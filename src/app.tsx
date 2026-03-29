import React, { useState, useCallback, useMemo } from "react";
import { Replicache } from "replicache";
import { useSubscribe } from "replicache-react";

import { M } from "./mutators";
import { listTodos, TodoUpdate, Priority } from "./todo";

import Header from "./components/header";
import MainSection from "./components/main-section";
import ErrorBoundary from "./components/error-boundary";
import "todomvc-app-css/index.css";

const App = ({ rep }: { rep: Replicache<M> }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
  const [tagFilter, setTagFilter] = useState<string | "all">("all");

  const todos = useSubscribe(rep, listTodos, { default: [] });
  const sortedTodos = useMemo(
    () => [...todos].sort((a, b) => a.sort - b.sort),
    [todos]
  );

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    for (const todo of sortedTodos) {
      for (const tag of todo.tags ?? []) {
        tags.add(tag);
      }
    }
    return Array.from(tags).sort();
  }, [sortedTodos]);

  const filteredTodos = useMemo(() => {
    return sortedTodos.filter((todo) => {
      if (
        searchQuery &&
        !todo.text.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      if (priorityFilter !== "all" && todo.priority !== priorityFilter) {
        return false;
      }
      if (
        tagFilter !== "all" &&
        !(todo.tags ?? []).includes(tagFilter)
      ) {
        return false;
      }
      return true;
    });
  }, [sortedTodos, searchQuery, priorityFilter, tagFilter]);

  const handleNewItem = useCallback(
    (text: string, priority: Priority, dueDate: string | null, tags: string[]) =>
      rep.mutate.createTodo({
        id: crypto.randomUUID(),
        text,
        completed: false,
        priority,
        dueDate,
        tags,
      }),
    [rep]
  );

  const handleUpdateTodo = useCallback(
    (update: TodoUpdate) => rep.mutate.updateTodo(update),
    [rep]
  );

  const handleDeleteTodos = useCallback(
    (ids: string[]) => {
      for (const id of ids) {
        rep.mutate.deleteTodo(id);
      }
    },
    [rep]
  );

  const handleCompleteTodos = useCallback(
    (completed: boolean, ids: string[]) => {
      for (const id of ids) {
        rep.mutate.updateTodo({ id, completed });
      }
    },
    [rep]
  );

  return (
    <ErrorBoundary>
      <div>
        <Header onNewItem={handleNewItem} />
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          tagFilter={tagFilter}
          onTagChange={setTagFilter}
          allTags={allTags}
        />
        <MainSection
          todos={filteredTodos}
          onUpdateTodo={handleUpdateTodo}
          onDeleteTodos={handleDeleteTodos}
          onCompleteTodos={handleCompleteTodos}
        />
      </div>
    </ErrorBoundary>
  );
};

function SearchBar({
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  tagFilter,
  onTagChange,
  allTags,
}: {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  priorityFilter: Priority | "all";
  onPriorityChange: (p: Priority | "all") => void;
  tagFilter: string | "all";
  onTagChange: (t: string | "all") => void;
  allTags: string[];
}) {
  return (
    <div className="search-bar" style={searchBarStyle}>
      <input
        type="text"
        placeholder="Search todos..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        style={searchInputStyle}
      />
      <select
        value={priorityFilter}
        onChange={(e) => onPriorityChange(e.target.value as Priority | "all")}
        style={selectStyle}
      >
        <option value="all">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      {allTags.length > 0 && (
        <select
          value={tagFilter}
          onChange={(e) => onTagChange(e.target.value)}
          style={selectStyle}
        >
          <option value="all">All tags</option>
          {allTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

const searchBarStyle: React.CSSProperties = {
  padding: "8px 16px",
  display: "flex",
  gap: "8px",
  alignItems: "center",
  background: "#fff",
  borderBottom: "1px solid #ededed",
};

const searchInputStyle: React.CSSProperties = {
  flex: 1,
  padding: "6px 12px",
  fontSize: "14px",
  border: "1px solid #ddd",
  borderRadius: "4px",
  outline: "none",
};

const selectStyle: React.CSSProperties = {
  padding: "6px 8px",
  fontSize: "14px",
  border: "1px solid #ddd",
  borderRadius: "4px",
  background: "#fff",
  cursor: "pointer",
};

export default App;

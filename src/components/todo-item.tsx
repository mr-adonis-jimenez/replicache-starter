import React, { useState } from "react";
import classnames from "classnames";
import { Todo, TodoUpdate, Priority } from "../todo";
import TodoTextInput from "./todo-text-input";

const priorityColors: Record<Priority, string> = {
  high: "#e74c3c",
  medium: "#f39c12",
  low: "#27ae60",
};

const priorityLabels: Record<Priority, string> = {
  high: "H",
  medium: "M",
  low: "L",
};

export function TodoItem({
  todo,
  onUpdate,
  onDelete,
}: {
  todo: Todo;
  onUpdate: (update: TodoUpdate) => void;
  onDelete: () => void;
}) {
  const { id } = todo;
  const [editing, setEditing] = useState(false);

  const handleDoubleClick = () => {
    setEditing(true);
  };

  const handleSave = (text: string) => {
    if (text.length === 0) {
      onDelete();
    } else {
      onUpdate({ id, text });
    }
    setEditing(false);
  };

  const handleToggleComplete = () =>
    onUpdate({ id, completed: !todo.completed });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (editing && e.key === "Escape") {
      setEditing(false);
    }
  };

  const priority = todo.priority ?? "medium";
  const dueDate = todo.dueDate;
  const tags = todo.tags ?? [];
  const isOverdue =
    dueDate && !todo.completed && new Date(dueDate) < new Date();

  let element;
  if (editing) {
    element = (
      <TodoTextInput
        initial={todo.text}
        onSubmit={handleSave}
        onBlur={handleSave}
      />
    );
  } else {
    element = (
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggleComplete}
        />
        <label onDoubleClick={handleDoubleClick}>
          <span
            style={{
              display: "inline-block",
              width: "18px",
              height: "18px",
              lineHeight: "18px",
              borderRadius: "50%",
              background: priorityColors[priority],
              color: "#fff",
              fontSize: "10px",
              fontWeight: "bold",
              textAlign: "center",
              marginRight: "8px",
              verticalAlign: "middle",
            }}
            title={`Priority: ${priority}`}
          >
            {priorityLabels[priority]}
          </span>
          {todo.text}
          {dueDate && (
            <span
              style={{
                marginLeft: "8px",
                fontSize: "12px",
                color: isOverdue ? "#e74c3c" : "#999",
                fontWeight: isOverdue ? "bold" : "normal",
              }}
            >
              {isOverdue ? "Overdue: " : "Due: "}
              {dueDate}
            </span>
          )}
          {tags.length > 0 && (
            <span style={{ marginLeft: "8px" }}>
              {tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    display: "inline-block",
                    fontSize: "10px",
                    background: "#e8e8e8",
                    color: "#555",
                    padding: "1px 6px",
                    borderRadius: "10px",
                    marginRight: "4px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </span>
          )}
        </label>
        <button className="destroy" onClick={() => onDelete()} />
      </div>
    );
  }

  return (
    <li
      className={classnames({
        completed: todo.completed,
        editing,
      })}
      onKeyDown={handleKeyDown}
    >
      {element}
    </li>
  );
}

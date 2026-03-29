import React, { useState } from "react";
import TodoTextInput from "./todo-text-input";
import { Priority } from "../todo";

const Header = ({
  onNewItem,
}: {
  onNewItem: (
    text: string,
    priority: Priority,
    dueDate: string | null,
    tags: string[]
  ) => void;
}) => {
  const [showOptions, setShowOptions] = useState(false);
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [tagInput, setTagInput] = useState("");

  const handleSubmit = (text: string) => {
    const tags = tagInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);
    onNewItem(text, priority, dueDate || null, tags);
    setPriority("medium");
    setDueDate("");
    setTagInput("");
    setShowOptions(false);
  };

  return (
    <header className="header">
      <h1>todos</h1>
      <TodoTextInput
        initial=""
        placeholder="What needs to be done?"
        onSubmit={handleSubmit}
      />
      <div style={optionsToggleStyle}>
        <button
          onClick={() => setShowOptions(!showOptions)}
          style={toggleBtnStyle}
          type="button"
        >
          {showOptions ? "Hide options" : "Add details"}
        </button>
      </div>
      {showOptions && (
        <div style={optionsStyle}>
          <label style={labelStyle}>
            Priority:
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              style={inputStyle}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label style={labelStyle}>
            Due:
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              style={inputStyle}
            />
          </label>
          <label style={labelStyle}>
            Tags:
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="comma-separated"
              style={inputStyle}
            />
          </label>
        </div>
      )}
    </header>
  );
};

const optionsToggleStyle: React.CSSProperties = {
  textAlign: "right",
  padding: "4px 16px",
};

const toggleBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#999",
  cursor: "pointer",
  fontSize: "12px",
  textDecoration: "underline",
};

const optionsStyle: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  padding: "8px 16px",
  background: "#f5f5f5",
  borderBottom: "1px solid #ededed",
  flexWrap: "wrap",
  alignItems: "center",
};

const labelStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
  fontSize: "13px",
  color: "#555",
};

const inputStyle: React.CSSProperties = {
  padding: "4px 8px",
  fontSize: "13px",
  border: "1px solid #ddd",
  borderRadius: "3px",
};

export default Header;

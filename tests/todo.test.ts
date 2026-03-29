import { describe, it, expect } from "vitest";
import {
  TodoSchema,
  TodoUpdateSchema,
  CreateTodoSchema,
} from "../src/todo";

describe("TodoSchema", () => {
  it("validates a valid todo", () => {
    const result = TodoSchema.safeParse({
      id: "abc-123",
      text: "Buy groceries",
      completed: false,
      sort: 1,
      priority: "medium",
      dueDate: null,
      tags: [],
    });
    expect(result.success).toBe(true);
  });

  it("applies defaults for optional fields", () => {
    const result = TodoSchema.safeParse({
      id: "abc-123",
      text: "Buy groceries",
      completed: false,
      sort: 1,
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.priority).toBe("medium");
      expect(result.data.dueDate).toBeNull();
      expect(result.data.tags).toEqual([]);
    }
  });

  it("rejects empty text", () => {
    const result = TodoSchema.safeParse({
      id: "abc-123",
      text: "",
      completed: false,
      sort: 1,
    });
    expect(result.success).toBe(false);
  });

  it("rejects text over 500 characters", () => {
    const result = TodoSchema.safeParse({
      id: "abc-123",
      text: "a".repeat(501),
      completed: false,
      sort: 1,
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty id", () => {
    const result = TodoSchema.safeParse({
      id: "",
      text: "Some text",
      completed: false,
      sort: 1,
    });
    expect(result.success).toBe(false);
  });

  it("validates priority values", () => {
    for (const priority of ["low", "medium", "high"]) {
      const result = TodoSchema.safeParse({
        id: "abc",
        text: "Test",
        completed: false,
        sort: 1,
        priority,
      });
      expect(result.success).toBe(true);
    }
  });

  it("rejects invalid priority", () => {
    const result = TodoSchema.safeParse({
      id: "abc",
      text: "Test",
      completed: false,
      sort: 1,
      priority: "urgent",
    });
    expect(result.success).toBe(false);
  });

  it("validates tags array", () => {
    const result = TodoSchema.safeParse({
      id: "abc",
      text: "Test",
      completed: false,
      sort: 1,
      tags: ["work", "important"],
    });
    expect(result.success).toBe(true);
  });

  it("rejects more than 10 tags", () => {
    const result = TodoSchema.safeParse({
      id: "abc",
      text: "Test",
      completed: false,
      sort: 1,
      tags: Array.from({ length: 11 }, (_, i) => `tag${i}`),
    });
    expect(result.success).toBe(false);
  });

  it("validates dueDate as string or null", () => {
    const withDate = TodoSchema.safeParse({
      id: "abc",
      text: "Test",
      completed: false,
      sort: 1,
      dueDate: "2026-04-01",
    });
    expect(withDate.success).toBe(true);

    const withNull = TodoSchema.safeParse({
      id: "abc",
      text: "Test",
      completed: false,
      sort: 1,
      dueDate: null,
    });
    expect(withNull.success).toBe(true);
  });
});

describe("TodoUpdateSchema", () => {
  it("validates an update with text change", () => {
    const result = TodoUpdateSchema.safeParse({
      id: "abc-123",
      text: "Updated text",
    });
    expect(result.success).toBe(true);
  });

  it("validates an update with completion toggle", () => {
    const result = TodoUpdateSchema.safeParse({
      id: "abc-123",
      completed: true,
    });
    expect(result.success).toBe(true);
  });

  it("validates an update with priority change", () => {
    const result = TodoUpdateSchema.safeParse({
      id: "abc-123",
      priority: "high",
    });
    expect(result.success).toBe(true);
  });

  it("validates an update with tags change", () => {
    const result = TodoUpdateSchema.safeParse({
      id: "abc-123",
      tags: ["work"],
    });
    expect(result.success).toBe(true);
  });

  it("rejects update with only id (no actual changes)", () => {
    const result = TodoUpdateSchema.safeParse({
      id: "abc-123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects update with empty id", () => {
    const result = TodoUpdateSchema.safeParse({
      id: "",
      text: "Something",
    });
    expect(result.success).toBe(false);
  });

  it("rejects update with empty text", () => {
    const result = TodoUpdateSchema.safeParse({
      id: "abc",
      text: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("CreateTodoSchema", () => {
  it("validates a valid create input", () => {
    const result = CreateTodoSchema.safeParse({
      id: "abc-123",
      text: "New todo",
      completed: false,
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.priority).toBe("medium");
      expect(result.data.dueDate).toBeNull();
      expect(result.data.tags).toEqual([]);
    }
  });

  it("validates with all fields specified", () => {
    const result = CreateTodoSchema.safeParse({
      id: "abc-123",
      text: "New todo",
      completed: false,
      priority: "high",
      dueDate: "2026-04-15",
      tags: ["urgent", "work"],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.priority).toBe("high");
      expect(result.data.dueDate).toBe("2026-04-15");
      expect(result.data.tags).toEqual(["urgent", "work"]);
    }
  });

  it("rejects empty text", () => {
    const result = CreateTodoSchema.safeParse({
      id: "abc-123",
      text: "",
      completed: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing id", () => {
    const result = CreateTodoSchema.safeParse({
      text: "New todo",
      completed: false,
    });
    expect(result.success).toBe(false);
  });
});

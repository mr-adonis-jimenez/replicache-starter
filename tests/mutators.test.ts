import { describe, it, expect, vi, beforeEach } from "vitest";
import { mutators } from "../src/mutators";
import type { WriteTransaction } from "replicache";

function createMockTx(
  store: Map<string, unknown> = new Map()
): WriteTransaction {
  return {
    get: vi.fn(async (key: string) => store.get(key)),
    put: vi.fn(async (key: string, value: unknown) => {
      store.set(key, value);
    }),
    del: vi.fn(async (key: string) => {
      store.delete(key);
      return true;
    }),
    scan: vi.fn(() => ({
      values: () => ({
        toArray: async () => Array.from(store.values()),
      }),
    })),
    has: vi.fn(async (key: string) => store.has(key)),
    isEmpty: vi.fn(async () => store.size === 0),
  } as unknown as WriteTransaction;
}

describe("mutators.createTodo", () => {
  it("creates a todo with sort value 1 when store is empty", async () => {
    const store = new Map();
    const tx = createMockTx(store);

    await mutators.createTodo(tx, {
      id: "todo-1",
      text: "First todo",
      completed: false,
      priority: "medium",
      dueDate: null,
      tags: [],
    });

    expect(tx.put).toHaveBeenCalledWith("todo-1", {
      id: "todo-1",
      text: "First todo",
      completed: false,
      sort: 1,
      priority: "medium",
      dueDate: null,
      tags: [],
    });
  });

  it("creates a todo with incrementing sort value", async () => {
    const store = new Map<string, unknown>();
    store.set("todo-1", {
      id: "todo-1",
      text: "First",
      completed: false,
      sort: 5,
      priority: "medium",
      dueDate: null,
      tags: [],
    });

    const tx = createMockTx(store);

    await mutators.createTodo(tx, {
      id: "todo-2",
      text: "Second todo",
      completed: false,
      priority: "high",
      dueDate: "2026-04-01",
      tags: ["work"],
    });

    expect(tx.put).toHaveBeenCalledWith("todo-2", {
      id: "todo-2",
      text: "Second todo",
      completed: false,
      sort: 6,
      priority: "high",
      dueDate: "2026-04-01",
      tags: ["work"],
    });
  });

  it("rejects invalid todo input", async () => {
    const tx = createMockTx();
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await mutators.createTodo(tx, {
      id: "todo-1",
      text: "",
      completed: false,
    } as Parameters<typeof mutators.createTodo>[1]);

    expect(tx.put).not.toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe("mutators.updateTodo", () => {
  let store: Map<string, unknown>;

  beforeEach(() => {
    store = new Map();
    store.set("todo-1", {
      id: "todo-1",
      text: "Original",
      completed: false,
      sort: 1,
      priority: "medium",
      dueDate: null,
      tags: [],
    });
  });

  it("updates todo text", async () => {
    const tx = createMockTx(store);

    await mutators.updateTodo(tx, { id: "todo-1", text: "Updated" });

    expect(tx.put).toHaveBeenCalledWith("todo-1", {
      id: "todo-1",
      text: "Updated",
      completed: false,
      sort: 1,
      priority: "medium",
      dueDate: null,
      tags: [],
    });
  });

  it("updates todo completion status", async () => {
    const tx = createMockTx(store);

    await mutators.updateTodo(tx, { id: "todo-1", completed: true });

    expect(tx.put).toHaveBeenCalledWith("todo-1", {
      id: "todo-1",
      text: "Original",
      completed: true,
      sort: 1,
      priority: "medium",
      dueDate: null,
      tags: [],
    });
  });

  it("updates todo priority", async () => {
    const tx = createMockTx(store);

    await mutators.updateTodo(tx, { id: "todo-1", priority: "high" });

    expect(tx.put).toHaveBeenCalledWith("todo-1", {
      id: "todo-1",
      text: "Original",
      completed: false,
      sort: 1,
      priority: "high",
      dueDate: null,
      tags: [],
    });
  });

  it("updates todo tags", async () => {
    const tx = createMockTx(store);

    await mutators.updateTodo(tx, {
      id: "todo-1",
      tags: ["work", "important"],
    });

    expect(tx.put).toHaveBeenCalledWith("todo-1", {
      id: "todo-1",
      text: "Original",
      completed: false,
      sort: 1,
      priority: "medium",
      dueDate: null,
      tags: ["work", "important"],
    });
  });

  it("does nothing for non-existent todo", async () => {
    const tx = createMockTx(store);

    await mutators.updateTodo(tx, { id: "non-existent", completed: true });

    expect(tx.put).not.toHaveBeenCalled();
  });

  it("rejects invalid update (no fields besides id)", async () => {
    const tx = createMockTx(store);
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await mutators.updateTodo(tx, { id: "todo-1" } as Parameters<
      typeof mutators.updateTodo
    >[1]);

    expect(tx.put).not.toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

describe("mutators.deleteTodo", () => {
  it("deletes an existing todo", async () => {
    const store = new Map<string, unknown>();
    store.set("todo-1", {
      id: "todo-1",
      text: "To delete",
      completed: false,
      sort: 1,
    });

    const tx = createMockTx(store);
    await mutators.deleteTodo(tx, "todo-1");

    expect(tx.del).toHaveBeenCalledWith("todo-1");
  });

  it("rejects empty id", async () => {
    const tx = createMockTx();
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await mutators.deleteTodo(tx, "");

    expect(tx.del).not.toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

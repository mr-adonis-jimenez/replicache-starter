// Mutators are how you change data in Replicache apps.
//
// They are registered with Replicache at construction-time and callable like:
// `myReplicache.mutate.createTodo({text: "foo"})`.
//
// Replicache runs each mutation immediately (optimistically) on the client,
// against the local cache, and then later sends a description of the mutation
// to the server, so that the server can *re-run* the mutation against the
// authoritative datastore.
//
// See https://doc.replicache.dev/how-it-works#sync-details for details.

import { WriteTransaction } from "replicache";
import {
  Todo,
  listTodos,
  TodoUpdateSchema,
  CreateTodoSchema,
  CreateTodoInput,
  TodoUpdate,
} from "./todo";

export type M = typeof mutators;

export const mutators = {
  updateTodo: async (tx: WriteTransaction, update: TodoUpdate) => {
    const parsed = TodoUpdateSchema.safeParse(update);
    if (!parsed.success) {
      console.error("Invalid todo update:", parsed.error.message);
      return;
    }
    const prev = (await tx.get(parsed.data.id)) as Todo | undefined;
    if (!prev) return;
    const next = { ...prev, ...parsed.data };
    await tx.put(next.id, next);
  },

  deleteTodo: async (tx: WriteTransaction, id: string) => {
    if (typeof id !== "string" || id.length === 0) {
      console.error("Invalid todo id for deletion");
      return;
    }
    await tx.del(id);
  },

  createTodo: async (tx: WriteTransaction, todo: CreateTodoInput) => {
    const parsed = CreateTodoSchema.safeParse(todo);
    if (!parsed.success) {
      console.error("Invalid todo:", parsed.error.message);
      return;
    }
    const todos = await listTodos(tx);
    todos.sort((t1, t2) => t1.sort - t2.sort);

    const maxSort = todos.pop()?.sort ?? 0;
    await tx.put(parsed.data.id, {
      ...parsed.data,
      sort: maxSort + 1,
    });
  },
};

import { ReadTransaction } from "replicache";
import { z } from "zod";

export const Priority = {
  Low: "low",
  Medium: "medium",
  High: "high",
} as const;

export type Priority = (typeof Priority)[keyof typeof Priority];

export const TodoSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1).max(500),
  completed: z.boolean(),
  sort: z.number(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  dueDate: z.string().nullable().default(null),
  tags: z.array(z.string().max(50)).max(10).default([]),
});

export type Todo = z.infer<typeof TodoSchema>;

export const TodoUpdateSchema = z
  .object({
    id: z.string().min(1),
    text: z.string().min(1).max(500).optional(),
    completed: z.boolean().optional(),
    sort: z.number().optional(),
    priority: z.enum(["low", "medium", "high"]).optional(),
    dueDate: z.string().nullable().optional(),
    tags: z.array(z.string().max(50)).max(10).optional(),
  })
  .refine((data) => Object.keys(data).length > 1, {
    message: "Update must include at least one field besides id",
  });

export type TodoUpdate = z.infer<typeof TodoUpdateSchema>;

export const CreateTodoSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1).max(500),
  completed: z.boolean(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  dueDate: z.string().nullable().default(null),
  tags: z.array(z.string().max(50)).max(10).default([]),
});

export type CreateTodoInput = z.infer<typeof CreateTodoSchema>;

export async function listTodos(tx: ReadTransaction): Promise<Todo[]> {
  return (await tx.scan().values().toArray()) as Todo[];
}

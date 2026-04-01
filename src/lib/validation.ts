import { EntryType } from "@prisma/client";
import { z } from "zod";

export const transactionSchema = z.object({
  type: z.nativeEnum(EntryType),
  title: z.string().trim().min(2).max(80),
  amount: z.coerce.number().positive().max(1_000_000),
  categoryId: z.string().min(1),
  date: z.string().min(1),
  notes: z.string().trim().max(240).optional().or(z.literal("")),
});

export const transactionFilterSchema = z.object({
  type: z.nativeEnum(EntryType).optional().or(z.literal("")),
  categoryId: z.string().optional().or(z.literal("")),
  from: z.string().optional().or(z.literal("")),
  to: z.string().optional().or(z.literal("")),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(40),
  type: z.nativeEnum(EntryType),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
export type TransactionFilterInput = z.infer<typeof transactionFilterSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;

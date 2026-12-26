// LIBRARIES
import { z } from "zod";

// TYPES
import type { SaleFieldType } from "@/features/sales/types/salesTypes";

// The same rules as Rust's CreateSaleFieldRequest: a name of 1 to 40 characters, trimmed first so "  " fails.
// The type and whether it's optional are picked, never typed, so they can't be wrong: no checks, only their type.
// The whole request, so the organization goes along too (from the route, never typed: it can't fail).
export const createSaleFieldSchema = z.object({
    organizationId: z.string(),
    name: z.string().trim().min(1).max(40),
    type: z.custom<SaleFieldType>(),
    isOptional: z.boolean(),
});

export type CreateSaleFieldOutputSchema = z.output<typeof createSaleFieldSchema>;

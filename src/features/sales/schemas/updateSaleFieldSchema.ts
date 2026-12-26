// LIBRARIES
import { z } from "zod";

// SCHEMAS
import { createSaleFieldSchema } from "@/features/sales/schemas/createSaleFieldSchema";

// Editing follows the same rules as creating, so it reuses createSaleFieldSchema. Partial because the edit form sends only
// what changed. The organization and field go along too (from the route, never typed: they can't fail).
export const updateSaleFieldSchema = createSaleFieldSchema
    .omit({ organizationId: true })
    .partial()
    .extend({ organizationId: z.string(), fieldId: z.string() });

export type UpdateSaleFieldOutputSchema = z.output<typeof updateSaleFieldSchema>;

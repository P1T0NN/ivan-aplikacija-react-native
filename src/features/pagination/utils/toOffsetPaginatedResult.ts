// TYPES
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

// The paging fields every paginated Rust response has, whatever its items are called.
type RustPageResponse = {
    total: number;
    pageSize: number;
    nextPage: number | null;
};

// One page from Rust in the shape LegendListOffset expects. For a list query's `.match`:
//
//   (teamsResponse) => toOffsetPaginatedResult(teamsResponse.teams, page, teamsResponse),
//
// A response with more than the list (e.g. flags) spreads it: ({ ...toOffsetPaginatedResult(…), canManageTeam }).
export function toOffsetPaginatedResult<Item>(
    items: Item[],
    page: number,
    { total, pageSize, nextPage }: RustPageResponse,
): OffsetPaginatedResult<Item> {
    return { mode: "offset", items, page, limit: pageSize, nextPage, totalItems: total };
}

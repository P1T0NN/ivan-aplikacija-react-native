// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";
import { getPaginationItems } from "@/features/pagination/utils/getPaginationItems";
import { getPaginationTotalPages } from "@/features/pagination/utils/getPaginationTotalPages";

// TYPES
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

type PaginationProps = {
	// Straight from an offset-paginated API response (fetchOffsetQuery).
	pagination: Pick<
		OffsetPaginatedResult<unknown>,
		"page" | "limit" | "nextPage" | "totalItems"
	>;
	onPageChange: (page: number) => void;
	// Disable while the next page loads, so taps don't queue up.
	disabled?: boolean;
};

// Every slot shares the row equally (max 40pt), so 7 pages + 2 chevrons fit on the narrowest phones.
const SLOT = "h-10 max-w-10 flex-1 px-0";

// ‹ 1 … 4 5 6 … 20 › for offset-paginated lists. Without a total (includeTotal: false) it shows ‹ 5 ›.
export function Pagination({
	pagination,
	onPageChange,
	disabled = false,
}: PaginationProps) {
	const { t } = useTranslation();

	const { page, limit, nextPage, totalItems } = pagination;

	const totalPages =
		totalItems === undefined ? undefined : getPaginationTotalPages(totalItems, limit);

	const items = totalPages ? getPaginationItems(page, totalPages) : [page];

	const hasPreviousPage = page > 1;
	const hasNextPage = nextPage !== null;
	const isPreviousDisabled = disabled || !hasPreviousPage;
	const isNextDisabled = disabled || !hasNextPage;

	const handlePreviousPage = () => {
		onPageChange(page - 1);
	};

	const handleNextPage = () => {
		onPageChange(page + 1);
	};

	return (
		<View
			accessibilityRole="toolbar"
			accessibilityLabel={t("CustomComponents.Pagination.pagination")}
			className="w-full flex-row items-center justify-center gap-1"
		>
			<Button
				variant="ghost"
				className={SLOT}
				accessibilityLabel={t(
					"CustomComponents.Pagination.previousPage",
				)}
				disabled={isPreviousDisabled}
				onPress={handlePreviousPage}
			>
				<Icon as={ChevronLeft} size={18} />
			</Button>

			{items.map((item, index) => {
				if (item === "ellipsis") {
					return (
						// Two ellipses can be on screen, so the index keeps their keys apart.
						<View
							key={`ellipsis-${index}`}
							className={cn(SLOT, "items-center justify-center")}
						>
							<Text variant="muted">…</Text>
						</View>
					);
				}

				const isCurrent = item === page;
				const variant = isCurrent ? "default" : "ghost";

				// The current page is shown, not a link to itself.
				const handlePress = isCurrent
					? undefined
					: () => onPageChange(item);

				return (
					<Button
						key={item}
						variant={variant}
						className={SLOT}
						accessibilityLabel={t(
							"CustomComponents.Pagination.pageNumber",
							{ item: item },
						)}
						accessibilityState={{ selected: isCurrent }}
						disabled={disabled}
						onPress={handlePress}
					>
						<Text>{item}</Text>
					</Button>
				);
			})}

			<Button
				variant="ghost"
				className={SLOT}
				accessibilityLabel={t("CustomComponents.Pagination.nextPage")}
				disabled={isNextDisabled}
				onPress={handleNextPage}
			>
				<Icon as={ChevronRight} size={18} />
			</Button>
		</View>
	);
}

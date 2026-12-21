// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// LIBRARIES
import { Search, X } from "lucide-react-native";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";

// UTILS
import { cn } from "@/utils/cn";

type SearchInputProps = Omit<
	React.ComponentProps<typeof Input>,
	"value" | "onChangeText"
> & {
	value: string;
	onChangeText: (value: string) => void;
	// Show a panel under the input with `children` (suggestions, recent searches, results)
	// while the input is focused and has text. Off: no panel at all.
	dropdown?: boolean;
	children?: React.ReactNode;
	// Classes for the wrapper (e.g. "flex-1"); the input itself is styled here.
	className?: string;
};

// Search field: search icon, clear button while there's text, and an optional dropdown panel.
// It only collects the text; the server does the searching.
export function SearchInput({
	value,
	onChangeText,
	dropdown = false,
	children,
	className,
	placeholder,
	onFocus,
	onBlur,
	...inputProps
}: SearchInputProps) {
	const { t } = useTranslation();
	const placeholderText = placeholder ?? t("CustomComponents.SearchInput.search");

	const [isFocused, setIsFocused] = useState(false);

	const hasText = value.length > 0;
	const showDropdown = dropdown && isFocused && value.trim().length > 0;

	const handleFocus: NonNullable<typeof onFocus> = (event) => {
		setIsFocused(true);
		onFocus?.(event);
	};

	const handleBlur: NonNullable<typeof onBlur> = (event) => {
		setIsFocused(false);
		onBlur?.(event);
	};

	const handleClear = () => {
		onChangeText("");
	};

	return (
		<View className={cn("gap-1", className)}>
			<View className="justify-center">
				<Input
					value={value}
					onChangeText={onChangeText}
					placeholder={placeholderText}
					accessibilityRole="search"
					autoCapitalize="none"
					autoCorrect={false}
					returnKeyType="search"
					{...inputProps}
					className="pl-9 pr-10"
					onFocus={handleFocus}
					onBlur={handleBlur}
				/>

				{/* Decorative: taps go through to the input. */}
				<View pointerEvents="none" className="absolute left-3">
					<Icon
						as={Search}
						size={16}
						className="text-muted-foreground"
					/>
				</View>

				{hasText && (
					<Pressable
						accessibilityRole="button"
						accessibilityLabel={t(
							"CustomComponents.SearchInput.clearSearch",
						)}
						hitSlop={8}
						onPress={handleClear}
						className="absolute right-0 h-full w-10 items-center justify-center"
					>
						<Icon
							as={X}
							size={16}
							className="text-muted-foreground"
						/>
					</Pressable>
				)}
			</View>

			{/* In the layout flow, not floating: inside a list header a floating panel gets clipped by the rows. */}
			{showDropdown && (
				<View className="overflow-hidden rounded-md border border-border bg-popover shadow-sm shadow-black/5">
					{children}
				</View>
			)}
		</View>
	);
}

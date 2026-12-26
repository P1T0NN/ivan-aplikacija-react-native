// REACT NATIVE IMPORTS
import { Pressable, ScrollView, useWindowDimensions, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

type ChoiceListProps<T> = {
	title: string;
	// Values must be unique: they're the row keys (one may be null, e.g. "follow the phone"). Labels may repeat, e.g.
	// two organizations with the same name.
	options: readonly { value: T; label: string }[];
	value: T;
	// Only called for a different option: tapping the checked one does nothing.
	onChange: (value: T) => void;
	disabled?: boolean;
};

// Pick exactly one option from a titled list with a checkmark, like iOS Settings. Made for sheet content
// (LanguageSelector, Settings → Appearance); for 2–4 short options inline, use FiltersChoice.
export function ChoiceList<T>({
	title,
	options,
	value,
	onChange,
	disabled = false,
}: ChoiceListProps<T>) {
	const theme = THEME[useColorScheme()];
	const { height: windowHeight } = useWindowDimensions();

	// A long list (e.g. the 12 months on a small phone) scrolls instead of growing past the top of the screen.
	const maxListHeight = windowHeight * 0.6;

	return (
		<View className="gap-4">
			<Text variant="large">{title}</Text>

			<ScrollView
				className="grow-0"
				style={{ maxHeight: maxListHeight }}
				alwaysBounceVertical={false}
				nestedScrollEnabled
			>
				{options.map((option, index) => {
					const isSelected = option.value === value;
					const accessibilityState = {
						checked: isSelected,
						disabled,
					};

					const handleSelect = () => {
						if (!isSelected) onChange(option.value);
					};

					return (
						<View key={String(option.value)}>
							{index > 0 && <Separator />}

							<Pressable
								accessibilityRole="radio"
								accessibilityState={accessibilityState}
								disabled={disabled}
								onPress={handleSelect}
								className="min-h-12 flex-row items-center justify-between gap-3 py-3 active:opacity-70"
							>
								<Text>{option.label}</Text>

								{isSelected && (
									<SymbolView
										name={{
											ios: "checkmark",
											android: "check",
										}}
										size={18}
										tintColor={theme.primary}
									/>
								)}
							</Pressable>
						</View>
					);
				})}
			</ScrollView>
		</View>
	);
}

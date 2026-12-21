// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { BottomSheet, RNHostView } from "@expo/ui";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// LIB
import { THEME } from "@/lib/theme";

type ControlledBottomSheetProps = {
	isOpen: boolean;
	// Swipe down, tap outside or Android back.
	onClose: () => void;
	children: React.ReactNode;
};

// The native bottom sheet (SwiftUI / Jetpack Compose via @expo/ui) with the app's theme and padding, opened and
// closed by its parent. BottomSheetTrigger wraps it with a button; use it directly when something else opens it,
// e.g. one sheet for a whole list whose rows set what it shows.
export function ControlledBottomSheet({
	isOpen,
	onClose,
	children,
}: ControlledBottomSheetProps) {
	const theme = THEME[useColorScheme()];

	return (
		<BottomSheet
			isPresented={isOpen}
			onDismiss={onClose}
			// The native sheet doesn't know our theme, so paint it with the app background.
			containerColor={theme.background}
			contentPadding={0}
		>
			{/* Width from the sheet, height from the content, so the sheet fits what's inside. */}
			<RNHostView matchContents={{ vertical: true }}>
				<View className="px-6 pb-8 pt-6">{children}</View>
			</RNHostView>
		</BottomSheet>
	);
}

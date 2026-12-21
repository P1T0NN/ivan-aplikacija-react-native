// REACT IMPORTS
import { use } from "react";

// REACT NATIVE IMPORTS
import { ActivityIndicator } from "react-native";

// LIBRARIES
import { cssInterop } from "nativewind";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { TextClassContext } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { ActivityIndicatorProps } from "react-native";

// Lets className text colors (text-foreground, text-primary-foreground...) set ActivityIndicator's color prop.
cssInterop(ActivityIndicator, {
	className: { target: "style", nativeStyleToProp: { color: true } },
});

// Native loading spinner. Inside a Button it takes the button's text color, elsewhere the theme foreground.
export function Spinner({
	className,
	...props
}: ActivityIndicatorProps & { className?: string }) {
	const { t } = useTranslation();

	const textClass = use(TextClassContext);

	return (
		<ActivityIndicator
			accessibilityLabel={t("CustomComponents.Spinner.loading")}
			className={cn("text-foreground", textClass, className)}
			{...props}
		/>
	);
}

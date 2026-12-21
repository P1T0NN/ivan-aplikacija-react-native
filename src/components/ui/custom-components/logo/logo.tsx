// REACT NATIVE IMPORTS
import { Image } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// CONFIG
import { COMPANY_DATA } from "@/config";

// UTILS
import { cn } from "@/utils/cn";

// The company logo image. Rounded because it has a white background, which keeps it looking intentional in dark mode.
export function Logo({ className }: { className?: string }) {
	const { t } = useTranslation();

	const accessibilityLabelText = t('CustomComponents.Logo.alt', { name: COMPANY_DATA.NAME });

	return (
		<Image
			source={COMPANY_DATA.LOGO}
			accessibilityLabel={accessibilityLabelText}
			className={cn("h-20 w-20 rounded-2xl", className)}
			resizeMode="contain"
		/>
	);
}

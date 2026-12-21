// EXPO IMPORTS
import { Link } from "expo-router";
import * as WebBrowser from "expo-web-browser";

// TYPES
import type { ComponentProps } from "react";
import type { ExternalPathString } from "expo-router";

export function ExternalLink(
	props: Omit<ComponentProps<typeof Link>, "href"> & {
		href: ExternalPathString;
	},
) {
	// Open the link in an in-app browser instead of leaving the app.
	const handlePress: ComponentProps<typeof Link>["onPress"] = (event) => {
		event.preventDefault();
		WebBrowser.openBrowserAsync(props.href);
	};

	return <Link {...props} href={props.href} onPress={handlePress} />;
}

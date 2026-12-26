// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { getIdentityColors } from "@/utils/getIdentityColors";

type SalesHighlightCardProps = {
    // Whose sales, e.g. "Your sales".
    title: string;
    // From when, under the title.
    subtitle?: string;
    // Opens the sales. The whole card is tappable then, with an arrow in its corner.
    onPress?: () => void;
    // What's in the corner of a card that isn't tappable, e.g. a button.
    action?: React.ReactNode;
    children: React.ReactNode;
};

// The look of every sum of sales in the app, so it stands out from the plain cards around it: the organization's own color
// (like its avatar), soft circles in the corner, and an arrow when it opens the sales. SalesHighlightAmount and
// SalesHighlightStats go inside.
export function SalesHighlightCard({ title, subtitle, onPress, action, children }: SalesHighlightCardProps) {
    const theme = THEME[useColorScheme()];
    const { id: organizationId } = useCurrentOrganization();

    // Inline `style`: the color is computed per organization, and NativeWind only knows fixed classes (see
    // OrganizationAvatar). Text stays in the normal text color, readable on every tint.
    const { tint, strong } = getIdentityColors(organizationId, theme);
    const cardStyle = { backgroundColor: tint };
    const accentStyle = { backgroundColor: strong };

    const content = (
        <>
            {/* Decoration: two soft circles in the corner, cut off by the card. */}
            <View
                pointerEvents="none"
                className="absolute -right-16 -top-20 size-56 rounded-full opacity-10"
                style={accentStyle}
            />
            <View
                pointerEvents="none"
                className="absolute -right-6 top-16 size-28 rounded-full opacity-10"
                style={accentStyle}
            />

            {/* min-h: as high as the corner's arrow or button, so nothing moves when a button appears. */}
            <View className="min-h-10 flex-row items-center gap-3">
                <View className="flex-1">
                    <Text className="text-lg font-semibold">{title}</Text>
                    {subtitle !== undefined && <Text className="text-sm text-foreground/70">{subtitle}</Text>}
                </View>

                {action}

                {onPress && (
                    <View className="size-10 items-center justify-center rounded-full" style={accentStyle}>
                        <SymbolView
                            name={{ ios: "arrow.up.right", android: "arrow_outward" }}
                            size={18}
                            tintColor={theme.background}
                        />
                    </View>
                )}
            </View>

            {children}
        </>
    );

    if (!onPress) {
        return (
            <View className="gap-5 overflow-hidden rounded-3xl p-6" style={cardStyle}>
                {content}
            </View>
        );
    }

    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            className="gap-5 overflow-hidden rounded-3xl p-6 active:opacity-80"
            style={cardStyle}
        >
            {content}
        </Pressable>
    );
}

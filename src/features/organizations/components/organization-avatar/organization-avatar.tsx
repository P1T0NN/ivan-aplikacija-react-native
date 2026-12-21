// COMPONENTS
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// LIBRARIES
import { THEME } from "@/lib/theme";

// UTILS
import { cn } from "@/utils/cn";
import { mixHslColors } from "@/utils/mixHslColors";
import { getInitials } from "@/utils/getInitials";

type OrganizationAvatarProps = {
    // Picks the color, so an organization keeps the same one everywhere and after a rename.
    organizationId: string;
    name: string;
    // "default" in lists (48pt), "large" at the top of an organization's own page (80pt).
    size?: keyof typeof AVATAR_SIZE_CLASSES;
    className?: string;
};

// The circle and its initials grow together, so the letters keep the same share of the circle.
const AVATAR_SIZE_CLASSES = {
    default: { avatar: "size-12", initials: "text-base" },
    large: { avatar: "size-20", initials: "text-3xl" },
};

const AVATAR_COLOR_KEYS = ["chart1", "chart2", "chart3", "chart4", "chart5"] as const;

// Same id, same color: a small string hash, kept in range on every step so it never overflows.
function getAvatarColorKey(organizationId: string) {
    let hash = 0;

    for (const character of organizationId) {
        hash = (hash * 31 + character.charCodeAt(0)) % AVATAR_COLOR_KEYS.length;
    }

    return AVATAR_COLOR_KEYS[hash];
}

// An organization's initials on a soft tint of one of the theme's chart colors, in light and dark mode alike.
export function OrganizationAvatar({
    organizationId,
    name,
    size = "default",
    className,
}: OrganizationAvatarProps) {
    const theme = THEME[useColorScheme()];

    const avatarColor = theme[getAvatarColorKey(organizationId)];
    // SYSTEM DESIGN: inline `style`, because the color is computed per organization and NativeWind only knows
    // fixed classes. A light tint behind and a deep shade for the letters keep any chart color readable, at the
    // cost of the colors living in THEME instead of className. To go back to classes, add `chart-1`…`chart-5` to
    // tailwind.config.js and pick a class here instead.
    const fallbackStyle = { backgroundColor: mixHslColors(avatarColor, theme.background, 0.82) };
    const initialsStyle = { color: mixHslColors(avatarColor, theme.foreground, 0.35) };

    return (
        <Avatar alt={name} className={cn(AVATAR_SIZE_CLASSES[size].avatar, className)}>
            <AvatarFallback style={fallbackStyle}>
                <Text
                    className={cn(AVATAR_SIZE_CLASSES[size].initials, "font-bold")}
                    style={initialsStyle}
                >
                    {getInitials(name)}
                </Text>
            </AvatarFallback>
        </Avatar>
    );
}

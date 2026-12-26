// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";
import { getIdentityColors } from "@/utils/getIdentityColors";
import { getInitials } from "@/utils/getInitials";

type TeamAvatarProps = {
    // Picks the color, so a team keeps the same one everywhere and after a rename.
    teamId: string;
    name: string;
    // "default" in lists and on a podium (44pt), "cardSide" fills the left side of a team's card from top to bottom (the card is a row that clips its corners),
    // "large" is a rounded square at the top of the team's page and for the first team on a podium (64pt).
    size: keyof typeof TEAM_AVATAR_SIZE_CLASSES;
};

const TEAM_AVATAR_SIZE_CLASSES = {
    default: { avatar: "size-11 rounded-xl", initials: "text-sm" },
    cardSide: { avatar: "w-20 self-stretch", initials: "text-2xl" },
    large: { avatar: "size-16 rounded-2xl", initials: "text-2xl" },
};

// A team's initials on a soft tint of its own color. Never a circle, so teams don't look like people or organizations (circles).
// Hidden from screen readers: the team's name is always next to it.
export function TeamAvatar({ teamId, name, size }: TeamAvatarProps) {
    const theme = THEME[useColorScheme()];

    const { tint, strong } = getIdentityColors(teamId, theme);
    
    // Inline `style`, like OrganizationAvatar: the color is computed per team and NativeWind only knows fixed classes.
    const avatarStyle = { backgroundColor: tint };
    const initialsStyle = { color: strong };

    return (
        <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            className={cn("items-center justify-center", TEAM_AVATAR_SIZE_CLASSES[size].avatar)}
            style={avatarStyle}
        >
            <Text
                className={cn(TEAM_AVATAR_SIZE_CLASSES[size].initials, "font-bold")}
                style={initialsStyle}
            >
                {getInitials(name)}
            </Text>
        </View>
    );
}

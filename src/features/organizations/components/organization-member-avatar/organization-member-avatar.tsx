// COMPONENTS
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";
import { getInitials } from "@/utils/getInitials";

type OrganizationMemberAvatarProps = {
    name: string;
    // Their profile picture URL; null shows the initials.
    image: string | null;
    // "default" in lists (44pt), "medium" on the Profile card (64pt), "large" at the top of a member's own page (96pt).
    size?: keyof typeof MEMBER_AVATAR_SIZE_CLASSES;
    className?: string;
};

// The circle and its initials grow together, so the letters keep the same share of the circle.
const MEMBER_AVATAR_SIZE_CLASSES = {
    default: { avatar: "size-11", initials: "text-sm" },
    medium: { avatar: "size-16", initials: "text-base" },
    large: { avatar: "size-24", initials: "text-3xl" },
};

// A person's avatar: their photo, or their initials on a neutral circle while it loads, if it fails, or when they
// have none. Neutral on purpose, so people don't look like organizations (OrganizationAvatar is colored).
export function OrganizationMemberAvatar({ name, image, size = "default", className }: OrganizationMemberAvatarProps) {
    const imageSource = image === null ? undefined : { uri: image };

    return (
        <Avatar alt={name} className={cn(MEMBER_AVATAR_SIZE_CLASSES[size].avatar, className)}>
            {imageSource && <AvatarImage source={imageSource} />}
            <AvatarFallback>
                <Text
                    className={cn(
                        MEMBER_AVATAR_SIZE_CLASSES[size].initials,
                        "font-semibold text-muted-foreground",
                    )}
                >
                    {getInitials(name)}
                </Text>
            </AvatarFallback>
        </Avatar>
    );
}

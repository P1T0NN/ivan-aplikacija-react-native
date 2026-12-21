// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";

type OrganizationRoleBadgeProps = {
    // The role's name as the organization named it (user content, so not translated).
    roleName: string;
    // How wide it may grow before the name is cut with "…", e.g. "max-w-32" on a card, "max-w-48" in a hero.
    className?: string;
};

// A non-owner's role, as an outline badge on one line. The owner gets OrganizationOwnerBadge instead.
export function OrganizationRoleBadge({ roleName, className }: OrganizationRoleBadgeProps) {
    return (
        <Badge variant="outline" className={cn(className)}>
            <Text numberOfLines={1}>{roleName}</Text>
        </Badge>
    );
}

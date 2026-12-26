// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder for the big card with the sales on the organization's Home, so nothing jumps on load.
export function OrganizationHomeSalesHeroLoading() {
    return <Skeleton className="h-96 rounded-3xl" />;
}

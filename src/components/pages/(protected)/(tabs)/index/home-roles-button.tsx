// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

type HomeRolesButtonProps = {
    label: string;
    isPicked: boolean;
    onPress: () => void;
};

// One role to pick in HomeRoles: filled in while it's the picked one.
export function HomeRolesButton({ label, isPicked, onPress }: HomeRolesButtonProps) {
    const buttonVariant = isPicked ? "default" : "outline";
    const accessibilityState = { selected: isPicked };

    return (
        <Button
            variant={buttonVariant}
            accessibilityState={accessibilityState}
            onPress={onPress}
            className="grow rounded-full px-3"
        >
            <Text>{label}</Text>
        </Button>
    );
}

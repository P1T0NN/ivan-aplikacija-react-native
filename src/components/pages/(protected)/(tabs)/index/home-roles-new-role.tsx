// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationPermissionChecklist } from "@/features/organizations/components/organization-permission-checklist/organization-permission-checklist";

// DATA
import { EXAMPLE_NEW_ROLE_PERMISSIONS } from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

// TYPES
import type { OrganizationPermission } from "@/features/organizations/types/organizationsTypes";

// Try creating a role: what it's for, and the checklist from the real "Create a role" screen. Nothing is saved.
export function HomeRolesNewRole() {
    const { t } = useTranslation();

    const [permissions, setPermissions] = useState(EXAMPLE_NEW_ROLE_PERMISSIONS);

    const handleTogglePermission = (permission: OrganizationPermission) => {
        setPermissions((previousPermissions) =>
            previousPermissions.includes(permission)
                ? previousPermissions.filter((previousPermission) => previousPermission !== permission)
                : [...previousPermissions, permission],
        );
    };

    return (
        <View className="gap-5">
            <Text>{t("HomePage.HomeRolesNewRole.description")}</Text>

            <OrganizationPermissionChecklist
                selectedPermissions={permissions}
                onTogglePermission={handleTogglePermission}
            />

            <Text>{t("HomePage.HomeRolesNewRole.giveRole")}</Text>
        </View>
    );
}

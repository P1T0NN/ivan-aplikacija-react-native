// REACT NATIVE IMPORTS
import { Platform, View } from "react-native";

// EXPO IMPORTS
import { Stack, router, useLocalSearchParams, usePathname } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";
import AddIcon from "@expo/material-symbols/add.xml";
import EditIcon from "@expo/material-symbols/edit.xml";
import MailIcon from "@expo/material-symbols/mail.xml";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";

// HOOKS
import { CurrentOrganizationIdContext } from "@/features/organizations/hooks/useCurrentOrganizationId";
import { useColorScheme } from "@/hooks/useColorScheme";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// One organization's own tab bar, shown instead of the app's while the organization is open: Home, Members, Roles,
// Settings and You (the user's role and what it lets them do). More are added here, up to 5 in all.
// A tab the user's role can't use is hidden (Members needs view_members, Roles manage_roles, Settings
// edit_organization or being the owner), so they never see a tab
// that would only
// show "no access". NativeTabs can only hide a tab before it mounts (changing `hidden` later remounts the navigator),
// so the organization (and with it the user's permissions) loads first, behind a spinner. The tabs reuse that same
// query, so it's one request.
// Same colors as the app's tab bar (AppTabs). NativeTabs takes colors as props (no className), so they come from THEME.
// The native header above the tabs belongs to this screen of the (protected) Stack, so its buttons are declared here
// (Stack.Toolbar), not in a tab: on the Members tab, a "+" menu to invite someone (only with invite_members); on the
// Roles tab, a "+" to create a role; on the Settings tab, "Edit" to open Edit Organization (only with
// edit_organization).
export default function MyOrganizationLayout() {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const { organizationId } = useLocalSearchParams<{ organizationId: string }>();
    // Which tab is open: the header's "+" belongs to the Members tab only.
    const pathname = usePathname();

    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });
    const organization = organizationQuery.data;

    // Not a member, archived, or no connection: there's nothing to show any tab for.
    if (organizationQuery.isError) {
        return <OrganizationErrorOrNoPermission organizationQuery={organizationQuery} />;
    }

    if (!organization) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <Spinner size="large" />
            </View>
        );
    }

    const canViewMembers = hasOrganizationPermission(organization, "view_members");
    const canInviteMembers = hasOrganizationPermission(organization, "invite_members");
    const canManageRoles = hasOrganizationPermission(organization, "manage_roles");
    // The same rule as the Settings screen: its name and join code need edit_organization, deleting needs the owner.
    const canOpenSettings = organization.isOwner || hasOrganizationPermission(organization, "edit_organization");
    const isMembersTabOpen = pathname.endsWith("/members");
    const isRolesTabOpen = pathname.endsWith("/roles");
    const isSettingsTabOpen = pathname.endsWith("/settings");
    const canEditOrganization = hasOrganizationPermission(organization, "edit_organization");

    // Changes when either permission does, so the tabs remount with the right ones hidden (see `key` below).
    const tabsKey = `${canViewMembers}-${canManageRoles}-${canOpenSettings}`;

    // iOS takes SF Symbol names; Android's header only renders images, so Material Symbols XML drawables.
    const addIcon = Platform.OS === "ios" ? "plus" : AddIcon;
    // iOS shows the word "Edit", its convention for this button; Android's header only renders images, so a pencil.
    const editIcon = Platform.OS === "android" ? EditIcon : undefined;
    const inviteByEmailIcon = Platform.OS === "ios" ? "envelope" : MailIcon;

    const handleInviteMember = () => {
        router.push({
            pathname: "/organization-members/[organizationId]/invite-member",
            params: { organizationId },
        });
    };

    const handleEditOrganization = () => {
        router.push({
            pathname: "/organization-settings/[organizationId]/edit-organization",
            params: { organizationId },
        });
    };

    const handleCreateRole = () => {
        router.push({
            pathname: "/organization-roles/[organizationId]/create-role",
            params: { organizationId },
        });
    };

    return (
        // Hands the id to every tab: only the tab opened by the URL gets it as a param (useCurrentOrganizationId).
        <CurrentOrganizationIdContext value={organizationId}>
            {/* A native menu, so more ways to add people (e.g. sharing the join code) can join it later. */}
            {isMembersTabOpen && canInviteMembers && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Menu
                        icon={addIcon}
                        accessibilityLabel={t("MyOrganizationLayout.addMember")}
                    >
                        <Stack.Toolbar.MenuAction
                            icon={inviteByEmailIcon}
                            subtitle={t("MyOrganizationLayout.inviteByEmailDescription")}
                            onPress={handleInviteMember}
                        >
                            {t("MyOrganizationLayout.inviteByEmail")}
                        </Stack.Toolbar.MenuAction>
                    </Stack.Toolbar.Menu>
                </Stack.Toolbar>
            )}

            {/* The Roles tab only shows with manage_roles; checked again in case the role changed while it's open. */}
            {isRolesTabOpen && canManageRoles && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={addIcon}
                        accessibilityLabel={t("MyOrganizationLayout.createRole")}
                        onPress={handleCreateRole}
                    />
                </Stack.Toolbar>
            )}

            {isSettingsTabOpen && canEditOrganization && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={editIcon}
                        accessibilityLabel={t("MyOrganizationLayout.editOrganization")}
                        onPress={handleEditOrganization}
                    >
                        {t("MyOrganizationLayout.edit")}
                    </Stack.Toolbar.Button>
                </Stack.Toolbar>
            )}

            <NativeTabs
                // SYSTEM DESIGN: a new key when a tab's permission changes (e.g. the owner changed the user's role and the
                // organization refetched) remounts the tabs on purpose, back on Home, instead of flipping `hidden` on
                // mounted tabs, which NativeTabs doesn't support. Accepted because a role change while the
                // organization is open is rare.
                key={tabsKey}
                backgroundColor={theme.background}
                indicatorColor={theme.muted}
                labelStyle={{ selected: { color: theme.foreground } }}
            >
                <NativeTabs.Trigger name="index">
                    <NativeTabs.Trigger.Label>
                        {t("MyOrganizationLayout.home")}
                    </NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon
                        src={require("@/assets/images/tabIcons/home.png")}
                        renderingMode="template"
                    />
                </NativeTabs.Trigger>

                {/* A list screen: keeps the tab bar opaque when the list is scrolled to its end. Hidden without
            view_members: Rust would refuse the list (403). */}
                <NativeTabs.Trigger
                    name="members"
                    hidden={!canViewMembers}
                    disableTransparentOnScrollEdge
                >
                    <NativeTabs.Trigger.Label>
                        {t("MyOrganizationLayout.members")}
                    </NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon
                        sf={{ default: "person.2", selected: "person.2.fill" }}
                        md="group"
                    />
                </NativeTabs.Trigger>

                {/* A list screen like Members. Hidden without manage_roles: Rust would refuse every change. */}
                <NativeTabs.Trigger
                    name="roles"
                    hidden={!canManageRoles}
                    disableTransparentOnScrollEdge
                >
                    <NativeTabs.Trigger.Label>
                        {t("MyOrganizationLayout.roles")}
                    </NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon
                        sf={{ default: "shield", selected: "shield.fill" }}
                        md="shield"
                    />
                </NativeTabs.Trigger>

                {/* Hidden when the role can neither edit the organization nor delete it: the screen would only say
                "no access". */}
                <NativeTabs.Trigger name="settings" hidden={!canOpenSettings}>
                    <NativeTabs.Trigger.Label>
                        {t("MyOrganizationLayout.settings")}
                    </NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon
                        sf={{ default: "gearshape", selected: "gearshape.fill" }}
                        md="settings"
                    />
                </NativeTabs.Trigger>

                {/* Every member has a role, so it's never hidden. */}
                <NativeTabs.Trigger name="you">
                    <NativeTabs.Trigger.Label>
                        {t("MyOrganizationLayout.you")}
                    </NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon
                        sf={{ default: "person.crop.circle", selected: "person.crop.circle.fill" }}
                        md="account_circle"
                    />
                </NativeTabs.Trigger>
            </NativeTabs>
        </CurrentOrganizationIdContext>
    );
}

// REACT IMPORTS
import { useEffect, useState } from "react";

// REACT NATIVE IMPORTS
import { Platform } from "react-native";

// EXPO IMPORTS
import { Stack, router, usePathname } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";
import AddIcon from "@expo/material-symbols/add.xml";
import EditIcon from "@expo/material-symbols/edit.xml";
import MailIcon from "@expo/material-symbols/mail.xml";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";
import { OrganizationSettingsTabContext } from "@/features/organizations/hooks/useOrganizationSettingsTab";
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";
import { saveLastOrganizationId } from "@/features/organizations/utils/saveLastOrganizationId";

// TYPES
import type { OrganizationSettingsTab } from "@/features/organizations/types/organizationsTypes";

// One organization's own tab bar, shown instead of the app's while the organization is open: Home, Members, Teams
// and Settings (the user's place in the organization, and the organization itself). More are added here, up to 5 in all.
// Roles aren't a tab: they're rarely changed, so Settings opens them as a page of their own.
// Members is hidden without view_members, so nobody sees a tab that would only show "no access". NativeTabs can only
// hide a tab before it mounts (changing `hidden` later remounts the navigator), so the user's permissions must
// be known first: CurrentOrganizationProvider (app/(protected)/_layout.tsx) only renders this once they're loaded.
// Same colors as the app's tab bar (AppTabs). NativeTabs takes colors as props (no className), so they come from THEME.
// The native header above the tabs belongs to this screen of the (protected) Stack, so its buttons are declared here
// (Stack.Toolbar), not in a tab: on the Members tab, a "+" menu to invite someone (only with invite_members); on the
// Teams tab, a "+" to create a team (only for the owner); on the Settings tab's Organization part, "Edit" to open Edit
// Organization (only with edit_organization).
export default function OrganizationLayout() {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const organization = useCurrentOrganization();
    const organizationId = organization.id;

    // Which tab is open: each tab has its own header button. Compared in full, not by its ending: the pathname also
    // changes when a page is pushed over the tabs, and that page's path could end the same way.
    const pathname = usePathname();

    // Which part of Settings is open. Kept here because the header's "Edit" depends on it.
    const [selectedSettingsTab, setSelectedSettingsTab] = useState<OrganizationSettingsTab>("you");

    // So "Record a sale", opened from the app's Home, can fill this organization in.
    useEffect(() => {
        saveLastOrganizationId(organizationId);
    }, [organizationId]);

    const canViewMembers = hasOrganizationPermission(organization, "view_members");
    const canInviteMembers = hasOrganizationPermission(organization, "invite_members");
    const isMembersTabOpen = pathname === `/${organizationId}/members`;
    const isTeamsTabOpen = pathname === `/${organizationId}/teams`;
    const isSettingsTabOpen = pathname === `/${organizationId}/settings`;
    const canEditOrganization = hasOrganizationPermission(organization, "edit_organization");

    // "Edit" changes the organization, so not while Settings shows the user's own part.
    const canShowEditButton =
        isSettingsTabOpen && selectedSettingsTab === "organization" && canEditOrganization;

    // Changes when the permission does, so the tabs remount with Members shown or hidden (see `key` below).
    const tabsKey = String(canViewMembers);

    // iOS takes SF Symbol names; Android's header only renders images, so Material Symbols XML drawables.
    const addIcon = Platform.OS === "ios" ? "plus" : AddIcon;
    // iOS shows the word "Edit", its convention for this button; Android's header only renders images, so a pencil.
    const editIcon = Platform.OS === "android" ? EditIcon : undefined;
    const inviteByEmailIcon = Platform.OS === "ios" ? "envelope" : MailIcon;

    const handleInviteMember = () => {
        router.push({
            pathname: "/[organizationId]/members/invite-member",
            params: { organizationId },
        });
    };

    const handleCreateTeam = () => {
        router.push({
            pathname: "/[organizationId]/teams/create-team",
            params: { organizationId },
        });
    };

    const handleEditOrganization = () => {
        router.push({
            pathname: "/[organizationId]/settings/edit-organization",
            params: { organizationId },
        });
    };

    return (
        <>
            {/* A native menu, so more ways to add people (e.g. sharing the join code) can join it later. */}
            {isMembersTabOpen && canInviteMembers && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Menu
                        icon={addIcon}
                        accessibilityLabel={t("OrganizationLayout.addMember")}
                    >
                        <Stack.Toolbar.MenuAction
                            icon={inviteByEmailIcon}
                            subtitle={t("OrganizationLayout.inviteByEmailDescription")}
                            onPress={handleInviteMember}
                        >
                            {t("OrganizationLayout.inviteByEmail")}
                        </Stack.Toolbar.MenuAction>
                    </Stack.Toolbar.Menu>
                </Stack.Toolbar>
            )}

            {isTeamsTabOpen && organization.isOwner && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={addIcon}
                        accessibilityLabel={t("OrganizationLayout.createTeam")}
                        onPress={handleCreateTeam}
                    />
                </Stack.Toolbar>
            )}

            {canShowEditButton && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={editIcon}
                        accessibilityLabel={t("OrganizationLayout.editOrganization")}
                        onPress={handleEditOrganization}
                    >
                        {t("OrganizationLayout.edit")}
                    </Stack.Toolbar.Button>
                </Stack.Toolbar>
            )}

            <OrganizationSettingsTabContext value={{ selectedSettingsTab, setSelectedSettingsTab }}>
                <NativeTabs
                    // SYSTEM DESIGN: a new key when a tab's permission changes (e.g. the owner changed the user's role and the
                    // organization refetched) remounts the tabs on purpose, back on Home, instead of flipping `hidden` on
                    // mounted tabs, which NativeTabs doesn't support. Accepted because a role change while the
                    // organization is open is rare.
                    key={tabsKey}
                    backgroundColor={theme.background}
                    indicatorColor={theme.muted}
                    // The open tab's icon, then its label. Without a color for the icon, iOS makes it blue.
                    tintColor={theme.primary}
                    labelStyle={{ selected: { color: theme.primary } }}
                >
                    <NativeTabs.Trigger name="index">
                        <NativeTabs.Trigger.Label>
                            {t("OrganizationLayout.home")}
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
                            {t("OrganizationLayout.members")}
                        </NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon
                            sf={{ default: "person.2", selected: "person.2.fill" }}
                            md="group"
                        />
                    </NativeTabs.Trigger>

                    {/* A list screen, like Members. Never hidden: every member sees at least their own teams. */}
                    <NativeTabs.Trigger name="teams" disableTransparentOnScrollEdge>
                        <NativeTabs.Trigger.Label>
                            {t("OrganizationLayout.teams")}
                        </NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon
                            sf={{ default: "person.3", selected: "person.3.fill" }}
                            md="groups"
                        />
                    </NativeTabs.Trigger>

                    {/* Never hidden: every member has at least the You part. */}
                    <NativeTabs.Trigger name="settings">
                        <NativeTabs.Trigger.Label>
                            {t("OrganizationLayout.settings")}
                        </NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon
                            sf={{ default: "gearshape", selected: "gearshape.fill" }}
                            md="settings"
                        />
                    </NativeTabs.Trigger>
                </NativeTabs>
            </OrganizationSettingsTabContext>
        </>
    );
}

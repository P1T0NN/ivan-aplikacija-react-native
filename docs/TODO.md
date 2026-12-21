# TODO

Every endpoint below already exists in the Rust server (`ivan-aplikacija-backend`, `organizations_routes.rs`).
Restart Rust after any Rust change: an old build answers new routes with 405.

## 3. Owner tools

New organization tabs (in `[organizationId]/_layout.tsx`, hidden with `hidden={!permission}` like Members) or rows
in Settings. Each list is paginated in Rust: use `LegendListOffset`.

Join requests, sent invitations, the invite form and Roles are done.

- [x] **Roles**: a Roles tab (`[organizationId]/roles.tsx`, hidden without `manage_roles`, "+" in the header to create),
      `organization-roles/[organizationId]/create-role.tsx` and `organization-roles/[organizationId]/[roleId].tsx` (edit name and
      permissions; delete for custom roles; owner role read-only). Mutations: `createOrganizationRole`,
      `updateOrganizationRole`, `deleteOrganizationRole`.

## Loose ends

- [x] **Roles picker**: "Change role" now loads every role from `GET .../roles/all` (`fetchAllOrganizationRolesQuery`)
      instead of page 1 of the paginated list, so roles past Rust's page size (15) no longer go missing.
- [x] **Tab labels**: translated under `AppTabs` (the component's name). Explore was replaced by a Profile tab.
- [x] **Sign out button**: moved from the Home placeholder to the Profile tab (`(tabs)/profile.tsx`), with the language picker.
- [x] **Member page**: the email in the member's hero is wrapped in `CopyButton`.

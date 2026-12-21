# TODO

Every endpoint below already exists in the Rust server (`ivan-aplikacija-backend`, `organizations_routes.rs`).
Restart Rust after any Rust change: an old build answers new routes with 405.

## 3. Owner tools

New organization tabs (in `[organizationId]/_layout.tsx`, hidden with `hidden={!permission}` like Members) or rows
in Settings. Each list is paginated in Rust: use `LegendListOffset`.

Join requests, sent invitations and the invite form are done (`organization-members/[organizationId]/`:
`join-requests-and-invitations.tsx`, `invite-member.tsx`). Only Roles is left.

- [ ] **Roles** (next session): create, edit and delete roles with a permission checklist. Needs `manage_roles`.
    - Where: a "Roles" tab in `[organizationId]/_layout.tsx`, hidden with `hidden={!canManageRoles}` like Members
      (or a row in Settings that pushes the list). The list screen, plus one create/edit screen for a role.
    - Endpoints: `GET /organizations/{organizationId}/roles?page=N` (list), `GET .../roles/{roleId}` (one role with
      its permissions), `POST .../roles` (`{ name, permissions }`), `PATCH .../roles/{roleId}`
      (`{ name?, permissions? }`), `DELETE .../roles/{roleId}`. Read the Rust handlers
      (`*_organization_role_endpoint.rs`) for each one's statuses, and describe each mutation in `mutations/<action>.ts` with `appMutationOptions` (messages with
      `throwAppError({ … })`, refetch with `invalidates`).
    - List: paginated in Rust, so `LegendListOffset`. `fetchOrganizationRolesQuery` already exists (page 1 only, for
      the "Change role" picker): extend it to take `page` with its own `...Page` query key.
    - Permission checklist: reuse `ORGANIZATION_PERMISSION_OPTIONS` (`organizationPermissionsData.ts`) for icons and
      labels. The owner role has no permission rows (`isOwner` means all) and can't be edited or deleted.
    - Edit screen: `useFormChanges` for name and permissions, send only `form.changes`. Delete with a destructive
      `ConfirmActionButton`. Each mutation's `invalidates` is `organization(id)`, so the roles picker and members
      refresh.
    - Role names: 1–50 characters (Rust's `CreateOrganizationRoleRequest`): Zod schema in
      `features/organizations/schemas/`.

## Loose ends

- [ ] **Roles picker**: `fetchOrganizationRolesQuery` asks for page 1 only (Rust requires `?page=`). An organization
      with more roles than Rust's page size (15) would miss some in "Change role": either give Rust a non-paginated
      roles endpoint for pickers, or raise the limit there.
- [ ] **Tab labels**: "Home", "Explore", "Organizations" in `components/expo-components/app-tabs.tsx` are hard-coded
      English. Agree on a namespace, then translate them (CodingRules: components outside the documented folders).
- [ ] **Sign out button**: lives on the placeholder Home tab for now; move it to a real profile or settings screen.
- [ ] **Member page**: tapping the email to copy it: wrap it in `CopyButton`
      (`components/ui/custom-components/copy-button/`), like the join code in Settings.

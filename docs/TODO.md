# TODO

- [x] **Profile page design** (note for me): restyle the Profile tab to look like the Profile page in my other
      template project (react-native-universal-starter).

## Tomorrow (2026-12-25), in this order

### 1. Rust

- [x] Get the result of the full test run for `canManageTeam`: all 74 tests pass.
- [x] Restart Rust. With the old version running, the "+" and "..." on the team members page stay hidden for everyone.

### 2. Test on the phone

Nothing below was run on a device yet. Accounts: the owner, a team lead, a normal member. iPhone and Android if possible,
mostly for the sheets.

- [ ] Team members page: the owner and the lead see "+" and "..." (not on the lead's own card); a normal member sees neither.
- [ ] A normal member only sees their own teams. With `view_all_teams` they see all, still without "+" or "...".
- [ ] Add several people quickly: each button has its own spinner, and nobody flickers back.
- [ ] Remove from a team: spinner in the sheet, then it closes. Cancel, then open another member: the normal actions show.
- [ ] Make someone else the lead, as the lead: they move to the top, and "+" and "..." disappear for the old lead.
- [ ] Change role: the list is disabled with a spinner, then the sheet closes and the page shows the new role.
- [ ] Remove from the organization: spinner in the dialog, and only then back to the members list.
- [ ] Join requests and invitations: accept, decline, revoke, and cancel my own request. The dialog waits, then closes.
- [ ] Stop Rust and try one action: nothing closes or navigates, and the error shows.
- [ ] Screens that lost their props: Settings (both parts, join code), Edit organization (the name changes in every tab's
      header), Roles (create, edit, delete), the member page (my own and someone else's), Profile > Devices.

### 3. Commit

- [ ] Commit once the tests pass: nothing since "Changed Profile page to the best looking design" is committed. Stage with
      `git add -A`, because many files were moved.

### 4. Make the app simpler

- [x] Go through the whole app and list what is overcomplicated or has too much code. Only the list first; pick from it
      together before changing anything.
- [x] Known already: 7 screens and lists still use an `emptyComponent` variable. Write it directly on `LegendListOffset`,
      with an Empty component that takes the query, like `OrganizationTeamsEmpty`: the Members tab, Roles, My organizations,
      and the 4 invitation and join request lists.
- [x] Known already: `my-organizations/index.tsx` has `recycleItems`, but its cards own the "Restore" request, so scrolling
      can show the spinner on another organization. Remove it there.

Less code, in this order, before continuing with Teams:

- [x] 1. One `EmptyState` component for the 12 "icon + title + text" screens (empty, not found, no permission).
- [x] 2. One helper for the page mapping that 10 list queries repeat, and one for the `throw error` block in 17 queries.
- [x] 3. `ConfirmActionButton`: pass one `mutation` prop instead of `isPending`, `errorMessage` and `onOpen` (14 uses).
- [x] 4. `(protected)/_layout.tsx`: set the "minimal" back button once for the whole Stack, not on 12 screens. Update "Routes"
      in `CodingRules.md` too: a new screen then needs no `<Stack.Screen>` there.
- [x] 5. One `FormHeader` component for the 6 form screens with the same icon, heading and description.
- [x] 6. One shared card for the two "pending" cards (My organizations, the Members tab); each keeps its own texts.
- [x] 7. The 3 detail cards built by hand (organization details, You details, member details): use `SectionCard` and
      `ListRow`. They will look slightly different.
- [x] 8. Rust's status codes are explained in `apiConfig.ts` and again in each mutation or query: keep only the second.
- [x] 9. Unused code: deleted the 10 `…InputSchema` types. Kept for the template: `LogoSvg`, `ProgressBar`, `ExternalLink`,
      `useCursorInfiniteQuery`, `AnimatedIcon`, the `SearchInput` dropdown and the `usePagination` filters.
- [x] Bug fixed: on a join request card, Accept and Decline now wait for each other, also after the dialog is closed.

### 5. Continue with Teams

- [ ] Steps 6, 7 and 8 below, in that order.

## Teams

The Rust endpoints are all done (`features/teams` in the backend). Each step below is one finished, testable piece, and
only needs the steps above it.

Who can do what (only seeing all teams is a permission; for the rest, check `organization.isOwner` and `team.leadId`):

| Action                                              | Who                                         |
| --------------------------------------------------- | ------------------------------------------- |
| See a team and who is in it                         | Its members                                 |
| See all teams and who is in them                    | A role with `view_all_teams`, or the owner  |
| Create or delete a team                             | Owner                                       |
| Edit, add members, remove members, transfer lead    | The team's lead, or the owner               |
| Leave                                               | Anyone in the team, except the lead         |

A team always has a lead: the lead can't leave or be removed until someone else in the team becomes the lead.
The owner can manage a team without being in it.

### 1. Teams tab (the list)

- [x] Base of `features/teams/`: `types/teamsTypes.ts`, `data/teamsQueryKeysData.ts`, and a `teams` group in
      `RUST_API_ROUTE_PATHS`. Each later step adds its own types, keys and path. Nest the keys under
      `organizationsQueryKeys.organization(id)`, so refreshing the organization refreshes its teams.
- [x] `fetchOrganizationTeamsQuery`: `GET /organizations/{organizationId}/teams?page=1`.
- [x] Build the real `(tabs)/teams.tsx` with `LegendListOffset`: a card per team (name, description, lead, member count,
      a badge when I'm in it), loading, error, and an empty state that differs for the owner ("Create your first team")
      and everyone else.

### 2. Create a team (owner)

Second, because without it there are no teams to build the other screens with.

- [x] `createTeam` + `createTeamSchema`: `POST .../teams` (name 1-50, description optional, up to 100). 409 = name taken.
- [x] Open `teams/create-team.tsx` from a "+" in the header of the Teams tab and from the empty state.
- [x] Replace the placeholder in `teams/create-team.tsx` with the form.

### 3. Team page (read only)

- [x] `fetchTeamQuery`: `GET .../teams/{teamId}`, and `fetchTeamMembersQuery`: `GET .../teams/{teamId}/members?page=1`.
- [x] Screen `teams/[teamId]/index.tsx`: name, description and lead. A "not found" state for a deleted team (404).
- [x] Screen `teams/[teamId]/team-members.tsx`: the paginated members (lead first, with a "Lead" badge), opened from the
      "View all Team Members" card on the team page, which never loads them itself.
- [x] Open it from a team card, and right after creating a team.

### Who sees which teams

A member only sees the teams they're in, unless their role has `view_all_teams` (owners always do). No role gets it by
itself: the owner turns it on.

- [x] Rust: the `view_all_teams` permission, applied to the teams list, one team, and a team's members (404 if hidden).
- [x] App: the permission in the roles screens ("See all teams"), and texts for someone who is in no team.

### 4. Add members (lead or owner)

Before remove and transfer: a new team only has its creator in it, so those have nobody to work on yet.

- [x] `canManageTeam` (lead or owner), sent by Rust with the team and with its members: this and the next steps use it to
      show or hide buttons.
- [x] `fetchMembersNotInTeamQuery`: `GET .../teams/{teamId}/members-not-in-team?page=1&search=`. Not the normal members
      list: that needs `view_members`, which a lead may not have.
- [x] `addTeamMember`: `POST .../teams/{teamId}/members` with `{ userId }`.
- [x] Screen `teams/[teamId]/add-members.tsx`: search by name, tap "Add" on a row, stay on the screen to add more. The
      owner can add themselves here too.

### 5. Manage a member (lead or owner)

- [x] Tapping a member (not the lead) opens a sheet with the two actions below.
- [x] `transferTeamLead`: `POST .../teams/{teamId}/transfer-lead` with `{ userId }`, with a confirm step.
      Afterwards the old lead loses the manage buttons, unless they're the owner.
- [x] `removeTeamMember`: `DELETE .../teams/{teamId}/members/{userId}`, with a confirm step.

### Team members: one request instead of two

- [x] Rust: `canManageTeam` (the caller is the team's lead or the owner) in the response of `GET .../teams/{teamId}/members`.
- [x] App: read it in `team-members.tsx` and remove `teamQuery` there, which is only loaded to know who the lead is.

### 6. Edit a team (lead or owner)

- [x] `updateTeam` + `updateTeamSchema`: `PATCH .../teams/{teamId}`, sending only what changed. `description: ""` removes
      the description. 409 = name taken.
- [x] Screen `teams/[teamId]/edit-team.tsx` with `useFormChanges`, opened by "Edit" in the team page's header.

### 7. Leave and delete

- [x] `leaveTeam`: `POST .../teams/{teamId}/leave`. The lead sees "Make someone else the lead first" instead of the button.
- [x] `deleteTeam` (owner only, even the lead can't): `DELETE .../teams/{teamId}`. It can't be restored, unlike an
      organization. Go back to the Teams tab before the refetch.
- [x] Both are in `DangerZone` on a page of their own, `teams/[teamId]/team-settings.tsx`, opened by "Team settings" on
      the team page.

### 8. Fix the existing screens for team leads

Rust already answers 409 to a team lead in these places, but the app shows a message about owners.

- [x] `leaveOrganization`: say they must hand over the teams they lead first (now: "The owner can't leave").
- [x] `removeOrganizationMember`: say this person leads a team, which needs a new lead first (now: "Only an ownership
      transfer can change the owner").
- [x] `requestAccountDeletionCode` and `deleteUserAccount`: the message must cover both owning an organization and leading
      a team (now only owning).

### Needs the backend first (optional)

- [x] Rust: `GET /me/led-teams`, the teams I lead across all my organizations.
- [x] App: Delete account lists them next to the organizations I own, and each opens its team to hand it over.

## Sales

Rust: `features/sales`. Any member records their own sales, in the organization's currency.

- [x] App: pick the currency (USD or EUR) when creating an organization.
- [x] App: "Record a sale" page (`record-sale.tsx`), opened from the app's Home and an organization's Home, with the
      organization and team filled in when it's clear which ones are meant.
- [ ] Test on the phone: create an organization in EUR, and record a sale from both Home screens.
- [x] One member's sales: a card on the member's page opens them (`members/[userId]/sales.tsx`), and the permission
      "See other members' sales" in the roles screens.
- [x] One member's sales: Today / 7d / 30d / 90d / Custom (a calendar, at most 366 days), the sum, a team filter and a sort.
- [x] One team's sales: a card on the team's page with the last 30 days' total opens them (`teams/[teamId]/team-sales.tsx`),
      with the same periods and sort. For the team's lead and "See other members' sales".
- [x] Everyone's sales: the big card on the organization's Home with the last 30 days' total opens them (`sales.tsx`), with the
      same periods, team filter and sort. For "See other members' sales"; everyone else sees their own sales there.
- [x] Delete a sale: tap it in any list of sales. Your own, or anyone's with the permission "Delete other members' sales".
- [x] Custom fields ("Customer", "Invoice number"): "Manage sale fields" in Settings > Organization (add, edit, order,
      delete), on "Record a sale", and in a member's sales.
- [x] Compare with the previous period (`SalesComparison`): under every sum of sales, "+12%" or "-12%" against as many days right
      before it (7d: the 7 days before those). Today: yesterday until the same time.

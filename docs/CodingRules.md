# Coding Rules

## Where code lives

The backend is the Rust server, a separate project. So this app has no `server/` or `shared/` folder: everything in `src/` is app code, except the Expo API routes (`app/api/`) and the Better Auth server they use (`lib/betterAuth/server/`).

| Folder                                    | What goes there                                                        | Example                                                     |
| ----------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------- |
| `app/`                                    | Routes only: screens, `_layout.tsx`, API routes (`app/api/`)           | `app/(unprotected)/register.tsx`                            |
| `features/<feature>/`                     | Everything that belongs to one feature                                 | `features/auth/schemas/registerSchema.ts`                   |
| `components/ui/`                          | React Native Reusables, added with its CLI                             | `components/ui/button.tsx`                                  |
| `components/ui/custom-components/<name>/` | Our own reusable components, used by any feature or screen             | `components/ui/custom-components/spinner/spinner.tsx`       |
| `components/pages/<route>/`               | Parts of one screen, split out so the route file stays short           | `components/pages/(unprotected)/register/register-form.tsx` |
| `components/expo-components/`             | Components kept from the Expo template                                 | `components/expo-components/app-tabs.tsx`                   |
| `lib/<library>/`                          | Setup of, and wrappers around, one library: all of it in its folder    | `lib/i18n/`, `lib/zod/zodConfig.ts`                         |
| `hooks/`, `utils/`, `constants/`          | Generic code that no feature owns                                      | `hooks/useColorScheme.ts`, `utils/cn.ts`                    |
| `config.ts`                               | Company data (name, logo, email)                                       | `COMPANY_DATA`                                              |

- One feature, one folder. Everything a feature needs (components, mutations, queries, schemas, types, data, hooks, utils, config) goes in `features/<feature>/`, never scattered into the root `components/`, `hooks/`, `utils/` or `constants/`. Those are only for code no feature owns.
- The same for libraries: everything for i18n is in `lib/i18n/`, everything for Zod in `lib/zod/`.
- `app/` holds routes only. A screen that grows gets split into `components/pages/<route>/`; each part imports and calls what it needs itself, so the route file stays a short list of parts.
- Keep prop drilling minimal. If a component can get or do something itself, it does, and its parent doesn't pass it: ids from the route (`useLocalSearchParams`) or the open organization (`useCurrentOrganization`), the signed-in user (`authClient.useSession`), translations, mutations, navigation and their `handle…` functions. Props are only for what just the parent knows: the item of a list, state it shares between its children (the open page, what a sheet shows), and data it already loaded. Exception: `components/ui/` stays generic, so those take everything as props.
- `components/pages/` mirrors `app/`: a screen's parts live at its route's path, with the file name as the last folder. `app/(protected)/(organization)/[organizationId]/teams/create-team.tsx` → `components/pages/(protected)/(organization)/teams/create-team/`; an `index.tsx` gets an `index/` folder (`(tabs)/profile/index/`). Only `[organizationId]` is left out, because everything in `(organization)` is under it and Windows has a 260-character path limit. Files keep the component's full name (`organization-teams-create-team-form.tsx`); folders inside a screen's folder are short (`member-actions/`, `join-list/`).
- The app never imports `lib/betterAuth/server/`. Only API routes (`app/api/`) do.
- Loading placeholders (skeletons shown while something loads, `…-loading.tsx`) go in a `loading/` folder inside the folder of the components they stand in for: `components/pages/(protected)/(organization)/roles/index/loading/organization-roles-loading.tsx`, next to `organization-role-card.tsx` one level up.

**Routes**

Folders in parentheses only organize files: they're never part of the URL, so `router.push` leaves them out.

| The new screen is…                                        | It goes in                                                              | Example                                              |
| --------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------- |
| For signed-out users                                      | `app/(unprotected)/`                                                    | `login.tsx`                                          |
| A tab of the app, or a screen opened from one             | `app/(protected)/(tabs)/<tab>/`                                         | `profile/devices.tsx`                                |
| A tab of an organization                                  | `app/(protected)/(organization)/[organizationId]/(tabs)/`               | `teams.tsx`                                          |
| A screen opened from inside an organization (no tab bar)  | `app/(protected)/(organization)/[organizationId]/<area>/`               | `roles/create-role.tsx`                              |

- A screen opened both from the app and from inside an organization goes right in `app/(protected)/` (`record-sale.tsx`). It takes the organization as a URL param; `useCurrentOrganization()` throws there.
- A new screen in `[organizationId]/<area>/` needs nothing in `app/(protected)/_layout.tsx`: its Stack gives every screen the "<" button. The screen sets its own title with `<Stack.Screen options={{ title }} />`, unless its hero shows the name. A new tab gets a `NativeTabs.Trigger` in `[organizationId]/(tabs)/_layout.tsx`.
- Only `[organizationId]/(tabs)/` has a `_layout.tsx`, because everything under a tab bar's layout becomes a tab. `(organization)/` and `[organizationId]/` have none: their screens belong to the `(protected)` Stack, so "<" can go back to the app.
- Inside an organization (its tabs, and any screen in `[organizationId]/`), the open organization comes from `useCurrentOrganization()` (`features/organizations/hooks/`), already loaded: never your own `useQuery` with `fetchOrganizationQuery`. `CurrentOrganizationProvider`, in `app/(protected)/_layout.tsx`, fetches it once for every one of these screens, and shows the spinner or the error itself.
- What the user may do: one permission, `hasOrganizationPermission(organization, "manage_roles")`; only the owner, `organization.isOwner`. A rule that combines several things (a permission, who the owner or lead is, whether it's the user themselves) is never worked out in the app: Rust sends it as a `can…` flag with the item (`member.canRemove`, `team.canManageTeam`). Rust checks again when the action runs; these only show or hide buttons.
- An organization's URL is `/<organizationId>`, right at the root. A fixed route (`/profile`) always wins over it, but a mistyped one-word link opens as an organization that doesn't exist.
- Translations keep their names: an organization's tabs use `Organization<Tab>Page` (`OrganizationTeamsPage`), the screens opened from inside it `Organization<Area><Screen>Page` (`OrganizationRolesCreateRolePage`). `MyOrganizations` / `my-organizations` is only for the page that lists the organizations the user is in.

**Folders inside a feature**

- `components/<name>/<name>.tsx`, `mutations/`, `queries/`, `schemas/`, `types/<feature>Types.ts`, `data/`, `hooks/`, `utils/`, and `config.ts` for the feature's constants (`features/<feature>/config.ts`).
- `utils/`: plain functions, reusable, no React and no translations.
- `classes/`: one class per file, with `Class` ending both the file and class name.

**Admin code**

- Admin-only code (queries, mutations, utils) goes in an `admin/` subfolder and ends in `Admin`: `features/users/mutations/admin/banUserAdmin.ts`.
- Components never get an `admin/` folder: they're UI, not logic (`features/users/components/ban-user-button/`).
- Checks for _being_ an admin (`withAdmin`, `isAdmin`) are not admin-only code and stay where they are.
- Admin code stays in its feature (`users`, `posts`), never in a separate `admin` feature. Only routes follow the URL (`app/admin/`, `app/api/admin/`).

## Readability

- Long `if` condition? Move it into a named boolean `const`. Simple checks stay inline.
- Every name ends in what the value is, so nobody has to look it up:

    | Value                                    | Suffix / form                     | Example                                                       |
    | ---------------------------------------- | --------------------------------- | ------------------------------------------------------------- |
    | `useAppMutation` / `useMutation` result | `…Mutation`                       | `const sendSignInCodeMutation = useAppMutation(sendLoginSignInCode, { … })` |
    | A mutation (`appMutationOptions`, in `mutations/`) | No suffix: the action itself | `sendLoginSignInCode`, `archiveOrganization` (`mutations/archiveOrganization.ts`) |
    | `useQuery` result                        | `…Query`                          | `const usersQuery = useQuery({ … })`                          |
    | Zod schema                               | `…Schema`                         | `registerSchema`                                              |
    | Translated message                       | `…Message` / `…ErrorMessage`      | `resendErrorMessage`, not `errorMessage`                      |
    | Data that passed a schema                | `…ValidatedInput`                 | `sentSignInCodeValidatedInput` (from `mutation.variables`), not `sentTo` |
    | Label shown to the user                  | `…Label`                          | `buttonLabel`, not `label`                                    |
    | Options for a picker or list             | `…Options`                        | `languageChoiceOptions`, not `options`                        |
    | `useRef`                                 | `…Ref`                            | `hasVerifiedTokenRef`                                         |
    | Boolean                                  | `is…` / `has…` / `can…`           | `isLinkInvalid`, not `invalid`                                |
    | Event handler                            | `handle…`                         | `handleCreateAccount`                                         |

    Never a bare generic name (`data`, `result`, `value`, `options`, `label`, `error`, `change`) for a value that lives past one line.
- No inline arrow functions in JSX event props. Write a `handle<What>` function above the `return` and pass it:

    ```tsx
    const handleBanUser = () => {
    	banUserMutation.mutate({ userId, banReason, banExpiresIn }, { onSuccess });
    };

    <Button onPress={handleBanUser}>
    ```

    - A function that already takes the right arguments is passed as is (`onPress={close}`, `onChangeText={setEmail}`).
    - Exception: a value that only exists where it's used (a sheet's `close`, a filter sheet's `update`): `onPress={() => handleRevokeAll(close)}`.
    - In a `.map()`, work out per-item handlers and values before the callback's `return`.

- No logic in JSX props (ternaries, function calls). Compute a named `const` above the `return`:

    ```tsx
    const role = getUserRoleLevel(user.role) === "admin" ? "admin" : "user";

    <AdminUserManage role={role} />;
    ```

    Allowed inline: variables, literals, property access (`userId={user.id}`), a single `!` (`editable={!isPending}`), `className={cn(…)}`, and translation calls (`label={t("SettingsPage.SettingsPreferences.appearance")}`).

- Convert types with `Boolean(x)`, `Number(x)`, `String(x)`, never `!!x`, `+x`, `"" + x` (`no-implicit-coercion`). Exception: to use `x` right after, in `x && x.y`, keep plain `x` or `x !== undefined`, because TypeScript doesn't narrow through `Boolean(x)`.
- Only `export` what another file imports.
- Type imports go under `// TYPES` as their own `import type`, never mixed into a value import with inline `type`, even from the same path. Several types from one path share one `import type`:

    ```tsx
    // LIBRARIES
    import { SUPPORTED_LANGUAGES, isSupportedLanguage } from "@/lib/i18n/config";

    // TYPES
    import type { AppLanguage } from "@/lib/i18n/config";
    import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";
    ```

    Never `import { SUPPORTED_LANGUAGES, type AppLanguage } from "@/lib/i18n/config"`.

- A deliberate trade-off gets a `// SYSTEM DESIGN:` comment: what was chosen, its cost, why it's accepted, how to change it.
- Exported types go in `features/<feature>/types/<feature>Types.ts` (`features/pagination/types/paginationTypes.ts`). Types used in one file stay there, unexported. Types inferred from a Zod schema stay next to the schema. Global types with no feature go in `types/appTypes.ts` (rarely needed).

## Translations

- The setup is i18next + react-i18next (`src/lib/i18n/index.ts`). English messages live in `src/lib/i18n/locales/en.json`, as nested objects: namespace, optional component/template/schema owner, then message keys. Calls use dotted paths such as `t("SettingsPage.SettingsPreferences.appearance")`. In components, get `t` from `useTranslation()` (`react-i18next`); outside components, `import i18n from "@/lib/i18n"` and call `i18n.t(...)`. Keys are type-checked against `en.json` (`src/lib/i18n/i18next.d.ts`), so a wrong key fails `tsc`.
- Everything i18n lives in `src/lib/i18n/`. Supported languages (with their own names) are in `config.ts`. Which language the app shows is in `language.ts`: the user's saved pick, otherwise the phone's language. Changing it (`changeAppLanguage`) saves the pick and reloads the app; never call `i18n.changeLanguage`, since `i18n.t()` text outside components would keep the old language.
- To add a language: create `locales/<code>.json` with every English key and add it to `resources` in `src/lib/i18n/index.ts`. The app's language is the phone's (`expo-localization`), falling back to English when it isn't supported.
- Emails are written and translated by the Rust server, not here. The app sends its language along with the request that triggers the email (e.g. asking for a sign-in code sends it in the `APP_LOCALE_HEADER` header; Rust endpoints take `locale` in the body), and Rust falls back to English for a missing or unknown code. Never hardcode English in the app.
- Use named placeholders for dynamic text: `t("VerifyPage.codeSentDescription", { length: OTP_LENGTH, email })`. Keep complete sentences in the catalog so translations control spacing and word order. Translate text during rendering or in handlers; module-level display data stores keys, not translated strings.
- Call `t("...")` directly where the text is used: JSX props (`label={t("SettingsPage.SettingsPreferences.appearance")}`), JSX content (`<Text>{t("SettingsPage.SettingsPreferences.language")}</Text>`), and component-local configuration or handlers. Translation calls are an exception to the rule against function calls in JSX props. Use a named constant only when the translated value is reused or participates in meaningful logic; a single translation needs no extra variable.
- Translate user-facing text, including labels, accessibility text, empty states, and messages. Keep identifiers, route names, and user-provided content as data.
- Keys have at most two dots: `Namespace.key` or `Namespace.Owner.key`. Use descriptive camelCase leaf keys, except error messages.
- Error messages all live under `ErrorMessages`, with UPPER_SNAKE_CASE leaf keys. General errors (any feature can hit them) go in `ErrorMessages.AppErrors.<KEY>` (`ErrorMessages.AppErrors.NETWORK`). Errors that belong to one feature go in `ErrorMessages.<FeatureName>.<KEY>` (`ErrorMessages.Auth.SIGN_IN_CODE_NOT_SENT`). Never put error messages under a page, component or `Data` namespace.
- Keep top-level namespaces in every locale file in this order: `CustomComponents`, feature namespaces (`<FeatureName>Feature`), layout namespaces, feature data namespaces (`<FeatureName>Data`), page namespaces, `EmailTemplates`, `ErrorMessages`, then `ValidationMessages` last. Add a namespace when it has messages; empty placeholder objects are unnecessary.
- Derive page and layout namespaces from the public route in PascalCase, ignoring route groups such as `(protected)` and `(tabs)` and the `index` filename. Include parent paths such as `admin` and `settings`. A detail route for one entity uses its singular name (`users/[id]` becomes `User`).

    | Text owner                                               | Key pattern                                       | Example                                                                                      |
    | -------------------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------- |
    | Page                                                     | `<PageName>Page.<key>`                            | `app/admin/users/[id]/index.tsx` → `AdminUserPage.title`                                     |
    | Top-level page                                           | `<PageName>Page.<key>`                            | `app/(protected)/(tabs)/settings/index.tsx` → `SettingsPage.title`                           |
    | Nested page                                              | `<Parent><PageName>Page.<key>`                    | `settings/sign-in-methods/index.tsx` → `SettingsSignInMethodsPage.title`                     |
    | Page component                                           | `<PageNamespace>.<ExactComponentName>.<key>`      | `SettingsSignInMethodsPage.SettingsSignInMethodItem.connect`                                 |
    | Feature component (`features/<feature>/components/`)     | `<FeatureName>Feature.<ExactComponentName>.<key>` | `AuthFeature.LogoutButton.label`                                                             |
    | Custom UI component (`components/ui/custom-components/`) | `CustomComponents.<ExactComponentName>.<key>`     | `CustomComponents.SearchInput.placeholder`                                                   |
    | Layout                                                   | `<RouteName>Layout.<key>`                         | `settings/_layout.tsx` → `SettingsLayout.title`                                              |
    | Email template (only if one is ever rendered here)       | `EmailTemplates.<ExactTemplateName>.<key>`        | `EmailTemplates.footerEmail.ignoreRequest`                                                   |
    | Feature data in any `data/` folder                       | `<FeatureName>Data.<key>`                         | `features/auditLog/data/auditLogData.ts` → `AuditLogData.action`                             |
    | General error message                                    | `ErrorMessages.AppErrors.<KEY>`                   | `ErrorMessages.AppErrors.UNEXPECTED`                                                         |
    | Feature error message                                    | `ErrorMessages.<FeatureName>.<KEY>`               | `ErrorMessages.Auth.SIGN_IN_CODE_NOT_SENT`                                                     |
    | Zod's generic messages (`lib/zod/zodConfig.ts` only)     | `ValidationMessages.Zod.<key>`                    | `ValidationMessages.Zod.thisFieldIsRequired`                                                 |
    | Exceptional custom schema message                        | `ValidationMessages.<ExactSchemaName>.<key>`      | `ValidationMessages.adminAuditLogsQuerySchema.invalidDateRange`                              |

- Components use the exact declared component name. Descendants stay directly under their owning page, feature, or `CustomComponents` namespace, regardless of component depth: `SettingsSignInMethodsPage.SettingsSignInMethodXYZ.label`, never `SettingsSignInMethodsPage.SettingsSignInMethodItem.SettingsSignInMethodXYZ.label`.
- Component location determines its namespace: components under `features/<feature>/components/` use the feature namespace, and components under `components/ui/custom-components/` use `CustomComponents`, even when a page renders them. Page-specific components use their page namespace.
- Ownership follows where the text is declared. A page that passes translated labels as props uses page keys; a component declaring its own text uses component keys. Functions declared inside a component use that same component namespace (for example, `AdminAuditLogPage.AdminAuditLogDetailsSheet.<key>`).
- Keep utility files independent of translations and free of user-facing hardcoded text. Translate in the calling component and pass the text as an argument or prop; utilities get no translation namespace.
- Group user-facing text from feature data files under a top-level `<FeatureName>Data` namespace, rather than nesting it under a page or creating a separate namespace for every data filename. For example, use `AuditLogData.action`. Place these namespaces after layouts and before pages.
- Option arrays in data files store translation keys in `label`; components map them to translated labels before passing them to controls or label helpers. Data factories accept the caller's translator when building messages.
- Email templates are in the Rust server, so `en.json` has no `EmailTemplates` namespace. If an email is ever rendered here, it uses `EmailTemplates` with the exact template name and its original casing (for example, `footerEmail`), below page namespaces and above `ValidationMessages`.
- Prefer Zod's default messages, translated in `src/lib/zod/zodConfig.ts` under `ValidationMessages.Zod`. Only add a custom schema message when the generic message lacks context; use the exact schema variable name for that exceptional namespace.
- For text outside these ownership rules (such as a component outside the documented folders), agree on its namespace before translating it. For layouts with no public route name, use the declared layout function name (for example, the existing `TabLayout` and `HomeLayout`) to avoid collisions.

## React

- The React Compiler is on. Don't write `useMemo`, `useCallback` or `React.memo`. If one component breaks under it, add `"use no memo"` with a comment saying why.
- Read context with `use(SomeContext)`, not `useContext`.
- Ids that link elements (label → input) come from `useId()`.
- An effect that needs the latest props/state but shouldn't re-run on them: wrap that part in `useEffectEvent`.

## Platforms

- iOS and Android only. No web code, no `.web.tsx` files.
- Never deploy with `expo export --platform web`: it loads every screen on the server, where some native libraries (`sonner-native`) crash. The one API route, Better Auth, is hosted by `scripts/authServer.ts` (`bun run auth:start`, on Render), which runs `lib/betterAuth/server/auth.ts` directly. So nothing that file imports may need the phone (`react-native`, `expo-…`).
- On the PC, `bun run ngrok` serves the same API route through the Expo dev server.

## Styling

- NativeWind v4 (Tailwind CSS v3) with `className`. No `StyleSheet.create` or inline `style` unless NativeWind can't do it.
- Before styling something new (dark mode, themes, custom fonts, safe area insets, third-party components, platform differences), check [`docs/nativewind-docs.md`](nativewind-docs.md). It links every NativeWind page, so look up how it should be done and which utility fits, rather than guessing from Tailwind-for-web habits: not every web utility works on native.
- Tailwind only scans the paths in `content` in `tailwind.config.js` (`./src/**/*`). A file outside `src/` that uses `className` must be added there.
- `src/global.css` is imported once, in `src/app/_layout.tsx`. After changing `tailwind.config.js`, `metro.config.js` or `babel.config.js`, restart with `bunx expo start -c`.

## UI components

- Base UI components (button, input, text, label, dialog, …) come from [React Native Reusables](https://reactnativereusables.com) and live in `src/components/ui/`.
- AI never writes them by hand. When a screen needs one that isn't in `src/components/ui/` yet, AI stops and tells the user which ones to add, with the CLI command: `bunx @react-native-reusables/cli@latest add <names>`. The user runs it, then AI builds on the added files.
- Don't edit the added files for one screen's needs: style with `className` where they're used. Our own reusable components go in `components/ui/custom-components/`.
- Form fields: `FormInput` (`components/ui/custom-components/form/`) with `error={mutation.errorMessage}`. Picking one of several options in a form: `FormSelect` (same folder), which looks like `FormInput` and opens a `ChoiceList` sheet.
- A full-screen form wraps its content in `KeyboardFormLayout` (`components/ui/custom-components/keyboard-form-layout/`), once per screen, never inside `FormInput`. It centers the form (short forms with a heading); edit screens pass `position="top"` so the form starts under the header. The icon, heading and description above a form are `FormHeader` (`components/ui/custom-components/form-header/`), used directly in the screen: never build them by hand or wrap them in a header component of their own.
- Edit forms: `useFormChanges(initialValues)` (`hooks/`), never your own `useState` per field or hand-written "did it change?" checks. Save stays `disabled={!form.isDirty || mutation.isPending}`, the mutation sends only `form.changes` (with any ids next to them: `mutate({ organizationId, ...form.changes })`), and `mutate`'s `onSuccess` calls `form.reset(...)` with the saved values. Field values are `FormValue` (`components/ui/custom-components/form/formTypes.ts`).
- A form on a pushed screen has its main action twice: its own button at the bottom ("Save", "Create role", "Send invitation"), and `HeaderSubmitButton` (`components/ui/custom-components/header-submit-button/`) in the top-right of the header, so a long form can be sent without scrolling. Pass `action`: "save" for edit forms, "create" or "send" for the others (a short word: the bottom button says it in full). Render it inside the form component and give both buttons one `isSubmitDisabled` const (edit forms: `!form.isDirty || mutation.isPending`; other forms: `mutation.isPending`) and one handler, so they never disagree. Exception: Edit profile has only the header button, because its form is one field.
- Actions that need an "Are you sure?" step: `ConfirmActionButton` (`components/ui/custom-components/confirm-action-button/`). It shows the button and the `AlertDialog`; add `destructive` for hard-to-undo actions (disconnect, delete) to make both buttons red. The caller keeps the mutation and passes `mutation` (its `useAppMutation` result) and `onConfirm={(close) => …}`, calling `close` in `mutate`'s `onSuccess`. Never hand-build that dialog again. For an action inside a bottom sheet, `SheetConfirm` (`components/ui/custom-components/sheet-confirm/`) instead, shown in the sheet itself: on Android a dialog opens behind it.
- Settings-style screens (Profile, an organization's Settings) and read-only details (a member): `SectionCard` (`components/ui/custom-components/section-card/`), a titled card with an optional footer, filled with `ListRow`s (`components/ui/custom-components/list-row/`): icon, label, optional `description` under the label, optional value, and an `accessory` saying what a tap does (`chevron` opens a screen, `select` a picker sheet, `external` a website).
- Nothing to show (an empty list, no search results, something deleted, no permission): `EmptyState` (`components/ui/custom-components/empty-state/`): icon, title, description, and optional buttons as children. Never build that layout by hand. A failed request is `ErrorComponent` instead.
- Something is waiting for the user (an invitation, a join request): `AlertCard` (`components/ui/custom-components/alert-card/`), a tappable card at the top of the screen. `isActionNeeded` gives it the strong look with a red dot; without it, it's calm.
- `DangerZone` is only for destructive actions on a team, an organization or a user (delete an account, delete or leave an organization or a team, remove a member). Anything smaller (delete a role, revoke an invitation, sign out a device) is a plain `destructive` `ConfirmActionButton`, without a "Danger zone" title. The Danger zone goes last on the screen, one card for all its actions (`components/ui/custom-components/danger-zone/`): the red-bordered card with a warning icon and a "Danger zone" title. Pass a `description` when the default ("permanent, can't be undone") isn't true, e.g. an organization can be restored for 30 days.
- Loading: never swap the label for "Sending...". Show `{isPending && <Spinner />}<Text>Send</Text>` (`components/ui/custom-components/spinner/`).
- Searching for something: `SearchInput` (`components/ui/custom-components/search-input/`). Only for search fields, never as a plain text input. It only collects the text; the server does the searching.
- Any offset-paginated list: `LegendListOffset` (`components/ui/custom-components/legend-list-offset/`). It brings the summary row ("96 users · Page 1 / 5"), loading and empty states, the page numbers (`Pagination`) and the scroll back to the top. Never build that from a plain `LegendList` and `Pagination`.
- The page state for `LegendListOffset` always comes from `usePagination` (`features/pagination/hooks/`), destructured to only what the list has: `const { page, setPage } = usePagination()`, plus `search`, `setSearch` and `queryInput` with a search, or `usePagination({ sort: DEFAULT_SORT })` with a sort (`filters` the same way). It goes back to page 1 whenever the search, filters or sort change, and debounces the search: pass `queryInput` to both the query key and the fetch. A page that becomes empty (its last item was removed) needs no code: `LegendListOffset` goes to the page before it.
- Showing the logo, anywhere: `Logo` (`components/ui/custom-components/logo/`), never the image file directly.
- A button that opens a bottom sheet: `BottomSheetTrigger` (`components/ui/custom-components/bottom-sheet-trigger/`), which owns the open state. When something else opens the sheet (e.g. one sheet for a whole list, opened from its rows), use `ControlledBottomSheet` (`components/ui/custom-components/controlled-bottom-sheet/`) directly.
- Picking one option from a list, in a sheet (like iOS Settings): `ChoiceList` (`components/ui/custom-components/choice-list/`).
- The sort or a filter above a list: `ChoiceSheetButton` (`components/ui/custom-components/choice-sheet-button/`), a small round button that shows the picked option and opens a `ChoiceList`.
- Picking a period (first and last day): `DateRangePicker` (`components/ui/custom-components/date-range-picker/`), as sheet content. Days are strings like `"2026-12-25"` in the phone's time zone (`utils/toIsoDay`, `parseIsoDay`), never `new Date("2026-12-25")`, which is another day in some time zones.
- Picking the app's language: `LanguageSelector` (`components/ui/custom-components/language-selector/`), as sheet content.
- Links to websites: `WebBrowser.openBrowserAsync` (`expo-web-browser`), which opens them in an in-app browser instead of leaving the app. Exception: Stripe's pages open in the phone's real browser (`Linking.openURL`), always through `StripePageButton` (`features/subscriptions/components/`), which asks Rust for a new link on every tap.
- A value the user may want to paste elsewhere (a code, an email): `CopyButton` (`components/ui/custom-components/copy-button/`). It wraps what you show, copies `value` on tap and says "Copied" for a moment. Never call `expo-clipboard` yourself.
- Sending something out of the app (a join code, a link): `ShareButton` (`components/ui/custom-components/share-button/`), with a translated `message`. Never call `Share.share` yourself.

## Validation

- Zod v4. Never validate by hand (`email.includes("@")`, `name.length > 0`): every form and input gets a schema in `features/<feature>/schemas/` (`features/auth/schemas/registerSchema.ts`). Admin-only schemas (names start with `admin`) end in `Admin`.
- Names end in `Schema` (`registerSchema`). Inferred types too: `RegisterInputSchema`, `RegisterOutputSchema`, added only once something uses them.
- No custom messages in schemas unless the generic one lacks context. Zod's messages are translated once, globally, in `src/lib/zod/zodConfig.ts` (`ValidationMessages.Zod` in `en.json`), loaded first in `src/app/_layout.tsx`.
- Forms: put the schema in the mutation's options, `appMutationOptions({ mutationFn, schema: registerSchema })`. It covers the whole request, ids included (`organizationId: z.string()`, never typed, so it can't fail). Call `sendSignInCodeMutation.mutate({ name, email })` with the raw values. It validates them, sends only when they pass (with the schema's output: trimmed, lowercased), and puts one message per failing field in `sendSignInCodeMutation.fieldErrors.<field>` for each `FormInput`. Field errors refresh on every press. Never call `safeParse` / `flattenError` or track "has submitted" in a form yourself.

## Errors

Two kinds of failure, never mixed. **Expected failures are values** (`Result` from neverthrow), so a signature shows how a function can fail and the compiler makes the caller deal with it. **Defects are thrown** (a bug, the database down, Better Auth failing) and caught once, at a boundary.

**Expected failures**

- An expected failure is an `AppError` (`lib/neverthrow/appError.ts`): a plain object told apart by `type` (`network`, `http`, `parse`). Build it with its helper and return it: `return err(networkError(cause))`. Never `throw` an `AppError`.
- Add a member to the `AppError` union only when a new kind of failure needs different handling; otherwise reuse one.
- A function that can fail in an expected way says so in its return type: `Result<User, AppError>`, or `ResultAsync<User, AppError>` when async. Success is `ok(value)`, or `ok()` for an action.
- The caller handles the `Err`: pass it on (`if (result.isErr()) return err(result.error)`, or chain with `map` / `andThen`), or react to it by checking `result.error.type`. Never `_unsafeUnwrap` outside tests.
- Wrap code that throws for an expected reason (a library's "wrong code" error, a parser): `ResultAsync.fromPromise` / `Result.fromThrowable`, mapping the thrown value to an `AppError`.
- A query that finds nothing returns `null`; the caller decides what that means.

**Defects**

- Defect → let it throw. Never catch it in routes or mutations. Explain one of your own with a message: `throw new Error("EXPO_PUBLIC_RUST_API_URL is not set")`.
- Catch a defect only to react: try the backup provider, keep going because the action already happened. Then report it, unless it's rethrown.

**General**

- Success: plain data (`Response.json(data)`), or `{ success: true }` for an action. No `{ success, code, data }` envelope.
- Never put private data (emails, tokens, query values) in logs or error reports.
- A component that swaps its whole output (a form that becomes "Check your email") uses an early `if (…) return (…)` before the main `return`. When only part of the output changes (loading, error or content inside a layout that stays), render it inline in JSX with `? :` / `&&`.

**Showing errors in the app**

- Never show an error's own text: it's English and meant for developers. `t(getErrorMessageKey(error))` (`features/errors/utils/`) picks the translated message for any error a query or mutation threw: an `AppError`, a Better Auth error (by its status) or a lost connection. A new kind of general message gets a key under `ErrorMessages.AppErrors` in `en.json` and a case in `getErrorMessageKey`.
- Mutations: `useAppMutation` (`lib/tanstackQuery/`). It toasts every failure and returns `errorMessage` for inline display with `ErrorMessage`.
- An organization can be locked (not paid for) while somebody uses it: any request about it then answers 423. `queryClient` (`lib/tanstackQuery/`) handles that for every query and mutation: back to the user's organizations, with a message, never saying it's about money. Never handle 423 in a screen. A mutation from outside the organization (joining it) sets `staysOnOrganizationLocked: true`, so only the message shows.
- A query that failed to load: `<ErrorComponent query={query} />` (`features/errors/components/`), with the message and a retry.

**HTTP requests**

Never call `fetch` directly. Both helpers below return `ResultAsync<T, AppError>`: the parsed JSON body, or a `network` (no connection), `http` (an error status, with `status` and `body`) or `parse` (invalid JSON) error.

| Calling                           | Use                                                          | Example                                                             |
| --------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------- |
| Our Rust server                   | `rustApiFetch<T>(path, options)` (`lib/api/rustApiFetch.ts`) | `rustApiFetch<Post>(RUST_API_ROUTE_PATHS.posts.create, { method: "POST", body: { title } })` |
| Any other URL (a third-party API) | `fetchJson<T>(url, init)` (`lib/api/fetchJson.ts`)           | `fetchJson<Weather>("https://api.example.com/weather")`             |
| Better Auth (sign-in, session, …) | The Better Auth client, never these helpers                  | `authClient.signIn.emailOtp({ email, otp })`                            |

- `rustApiFetch` takes only the path: it adds `EXPO_PUBLIC_RUST_API_URL`, sends `body` as JSON and sets the headers. Never build a Rust URL by hand.
- `rustApiFetch` is the same call in the app and on our server; it picks the `Authorization` header itself. In the app: the signed-in user's JWT (Better Auth's `jwt` plugin), from `getRustApiJwt` (`lib/betterAuth/client/`), reused until shortly before it expires (`RUST_API_JWT_LIFETIME_SECONDS` in `lib/betterAuth/config.ts`). On our server (API routes, Better Auth): `RUST_API_SECRET`, which Rust's `/internal/...` routes require. Never call `authClient.token()` yourself. A cached JWT belongs to one session, so sign-out (`signOut`) needs nothing beyond `authClient.signOut()` for it; it also clears the TanStack Query cache, so the next account never sees the previous user's data.
- Every API path lives in `lib/api/apiConfig.ts`, never as a string literal at the call site: `RUST_API_ROUTE_PATHS`. Group them by feature (`RUST_API_ROUTE_PATHS.emails.sendSignInCode`). A new endpoint gets its entry there first, with only its method (`// GET`) above it. Who may call it and which status codes Rust answers go in the comment of its mutation or query, nowhere else.
- `fetchJson` needs an absolute URL: on iOS and Android there is no current site to resolve `/path` against.
- TanStack Query needs thrown errors: inside a `queryFn`, unwrap with `.match((data) => data, throwAppError())`. A paginated list maps its page with `toOffsetPaginatedResult` (`features/pagination/utils/`), never by hand.
- Inside a mutation's `mutationFn` (in its `appMutationOptions`), unwrap with `.match((data) => data, throwAppError({ 403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED", … }))` (`features/errors/utils/throwAppError.ts`). The mutation file already documents what each Rust status means there, so it also names the message for each status where the general one would mislead (404 "doesn't exist anymore" when it means "no organization has this code"). `getErrorMessageKey` and `useAppMutation` pick them up, so components never list error messages. `throwAppError()` with no keys keeps the general messages.

## Data fetching

**Queries**

- Use TanStack Query, never hand-written `isPending`/`error` state.
- Call `useQuery` in the component that shows the data. Lift it to the parent only when several children need it. Same key = one request.
- One screen, one request: if a screen shows several tables at once, its route returns them together (`Promise.all`). Separate requests only for things that load separately (e.g. "See all").
- Never write a query key by hand. Keys live in `features/<feature>/data/<feature>QueryKeysData.ts` and are nested, so invalidating a parent refreshes its children:

    ```ts
    useQuery({
        queryKey: usersQueryKeysAdmin.adminUser(id),
        queryFn: () => fetchUserQueryAdmin(id),
    });
    queryClient.invalidateQueries({
        queryKey: usersQueryKeysAdmin.adminUsers(),
    });
    ```

- Search, filter and sort always happen on the Rust server, in SQL. The app only sends the inputs.

**Mutations**

- Every mutation is described once, in `features/<feature>/mutations/<action>.ts` (file and export named after the action, no suffix: `archiveOrganization`), with `appMutationOptions` (`lib/tanstackQuery/appMutationOptions.ts`): `mutationFn` (the request and its error messages), `schema` for forms, and `invalidates` (what to refetch once it's done). Every function there gets the variables passed to `mutate`, so it never needs the component. Admin: `mutations/admin/<action>Admin.ts`.
- Components call `useAppMutation(<action>, { successMessage, onSuccess? })` with only what belongs to the screen: the success text, navigation, resetting a form. The result is `<action>Mutation`, so it never clashes with the mutation it uses: `const archiveOrganizationMutation = useAppMutation(archiveOrganization, …)`. No `useQueryClient` just to invalidate: `invalidates` does it. The screen's `onSuccess` runs before that refetch, so navigating away first keeps the old screens from refetching and failing.
- Nothing happens until the server answered. Tapping a button only shows its spinner (`isPending`) and disables it; navigating, closing a dialog or sheet, and changing a list all wait for success, in `onSuccess`. Never `close()` or `router.…` on the line after `mutate`. If the server refuses, the user is still where they were, with the error.
- The refetch is awaited: the mutation stays pending (spinner on) until the fresh data is on screen, and only then the success toast shows.
- Two requests that must not run together, in one component: disable both buttons while either `isPending`. In different components (Accept and Decline on a join request): give both the same `mutationKey` (`features/<feature>/data/<feature>MutationKeysData.ts`) and disable each with `useIsMutating({ mutationKey }) > 0`.
- Better Auth calls inside a `mutationFn` pass `fetchOptions: { throw: true }`.
- No optimistic updates: we had them, and undoing refused changes and items flickering back cost far more code than the short wait. If one button really must feel instant (a like button), use React's `useOptimistic` in that component only.

## Database

- No ORM. Queries are plain SQL through `pg`, always parameterized (`$1`, `$2`), never built by string concatenation.
- Our tables use camelCase columns. Better Auth's tables are created by its CLI and never hand-edited.
- Every table that stores a user's data references `user.id` and says what happens when the account is deleted: `ON DELETE CASCADE` when the rows are only theirs (posts, uploads, settings), `ON DELETE SET NULL` when the rows must outlive them (an order kept for accounting). Never leave it to the default, which blocks deleting the user. Files stored outside the database (uploads) get deleted with the account too.

## Lists

- Always `LegendList` (`import { LegendList } from "@legendapp/list/react-native"`). Never `FlatList`, `SectionList` or FlashList. Lists with sections use `@legendapp/list/section-list`.
- Before building or changing a list, check [`docs/legendlist-docs.md`](legendlist-docs.md). It links every LegendList v3 page (API, performance, guides, examples such as chat, grids and infinite feeds), so look up the right props instead of guessing from FlatList habits.
- Always pass `keyExtractor` with a stable, unique id (`(item) => item.id`), never the index: LegendList caches row sizes and recycled state by key.
- `recycleItems` on for long display-only lists (with `expo-image`, set `recyclingKey={item.id}`). Off when rows have their own state, animations or inputs, or reset that state with `useRecyclingState` / `useRecyclingEffect`.
- Leave `estimatedItemSize` out unless rows are far from 100px tall; use `getFixedItemSize` only when every row's height is truly fixed.
- No `extraData`: it re-renders every row. Let rows read what they need from context or their own query.

## Native tabs

- Every tab renders at startup. Defer heavy content until first focus (`useFocusEffect` + a flag).
- The `ScrollView` must be the tab screen's first child (or wrap it in `<View collapsable={false}>`).
- List making the tab bar transparent? Set `disableTransparentOnScrollEdge` on the trigger.
- Never add or remove tabs at runtime. Use `hidden` before mount. Max 5 tabs.
- Headers and pushed screens go in each tab's own `Stack` (`_layout.tsx`), not on `NativeTabs`.

## Tests

- All tests live in `tests/`, mirroring the folders of the code they cover. Never next to the code.
- Run `bun run lint` and `bunx tsc --noEmit` before calling a task done.

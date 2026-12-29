# TODO

## Test paid organizations (Stripe), from 2026-12-30

All six parts are built. The type check and lint pass, but nothing was tested on a phone yet. The rules are in the backend's
`docs/TODO.md`, "Stripe subscriptions".

If something is wrong, write down the step number and what you saw.

### Before you start

- [x] Save the customer portal settings in Stripe's dashboard (test mode).
- [ ] Check the PC's Wi-Fi address with `ipconfig` (IPv4 Address). It must be the one in `EXPO_PUBLIC_RUST_API_URL` in the
      app's `.env` (last time `192.168.101.7`; it changed four times). After changing `.env`, restart Expo.
- [ ] To stop it from changing: Windows Settings > Network & internet > Wi-Fi > the network's properties > **Random hardware
      addresses** off. If it still changes, reserve an address for the PC in the router.
- [ ] Start the Rust server.
- [ ] Start the Stripe CLI and leave it open. The `whsec_...` it prints must be the backend's `STRIPE_WEBHOOK_SECRET`:

    ```
    stripe listen --events "customer.subscription.created,customer.subscription.updated,customer.subscription.deleted,customer.subscription.paused,customer.subscription.resumed" --forward-to localhost:3000/webhooks/stripe
    ```

- [ ] Start Expo and ngrok together: `bun run ngrok`. Open the app in Expo Go, with the phone on the same Wi-Fi.
- [ ] Have two accounts: **me** (the owner) and a **second account**.

Good to know:

- Test card: `4242 4242 4242 4242`, any future date, any CVC.
- After Stripe, the phone's browser opens `localhost`, which doesn't load. That's expected: switch back to Expo Go by hand.
- While paying, `stripe listen` should show `customer.subscription.created` with `[200]`. `[400]`: the webhook secret is wrong.
- After running SQL, leave the app and come back, so it refreshes.

### Round 1: the main flow (only me, no SQL)

- [ ] **1. Trial.** The create screen says "14 days free", and the button "Start free trial". Create `Test A`: the message says
      until when it's free, and the card says "Free trial · 14 days left" with a gift. If the screen says "Needs a
      subscription" instead, the trial of this account is already used. To get it back, run this with my email, leave the app
      and come back:

    ```sql
    UPDATE "organizationSubscription" SET "trialUserId" = NULL
    WHERE "trialUserId" = (SELECT "id" FROM "user" WHERE "email" = 'MY EMAIL');
    ```

- [ ] **2. Pay during the trial.** `Test A` > Settings > Organization > Subscription > **Pay**. Before
      paying it says "Free trial · 14 days left" and until when. Back in the app: "Checking your payment", then that is
      gone and the button is **Manage billing**.
- [ ] **3. Cancel.** **Manage billing** opens Stripe's page. Cancel there and go back: Settings says it was cancelled, with the
      end date (if not, leave the app and come back). Undo it on Stripe's page: both are gone.
- [ ] **4. No trial.** The create screen now says "Needs a subscription", and the button "Continue to payment". Create
      `Test B`: "Test B needs a subscription", with **Pay** and **Later**. **Later** goes to the list: a grey card with
      "Payment needed", which can't be opened.
- [ ] **5. Back without paying.** Tap **Pay** on that card and come back without paying. After about 20 seconds: "We don't see a
      payment yet". The card stays locked.
- [ ] **6. Pay for a locked one.** Tap **Pay** again and pay. The card becomes normal and opens.

### Round 2: a failed payment and locking (only me, with SQL)

- [ ] **7. The payment failed, still open.** Run this, then check `Test B`: "Open until" 3 days from now, and Settings says the
      last payment didn't go through.

    ```sql
    UPDATE "organizationSubscription" SET "status" = 'past_due', "pastDueSince" = now()
    WHERE "organizationId" = (SELECT "id" FROM "organization" WHERE "name" = 'Test B');
    ```

- [ ] **8. It locks while I'm using it.** Keep `Test B` open, run this ("lock Test B") and come back: I land on the list with "This
      organization is temporarily unavailable." The card says "Payment past due", with **Renew** and **Delete**.

    ```sql
    UPDATE "organizationSubscription" SET "status" = 'past_due', "pastDueSince" = now() - interval '4 days'
    WHERE "organizationId" = (SELECT "id" FROM "organization" WHERE "name" = 'Test B');
    ```

- [ ] **9. Renew.** It opens Stripe's page for managing the payment, not the one for paying. The card stays locked afterwards,
      because this failed payment isn't real.
- [ ] **10. Unlock it again** ("unlock Test B"). The card becomes normal.

    ```sql
    UPDATE "organizationSubscription" SET "status" = 'active', "pastDueSince" = NULL
    WHERE "organizationId" = (SELECT "id" FROM "organization" WHERE "name" = 'Test B');
    ```

### Round 3: the second account

- [ ] **11. A member sees nothing about money.** The second account joins `Test B`. No "Free trial", no "Open until", no Subscription in Settings.
- [ ] **12. A locked card for a member.** Lock `Test B` (step 8). The second account sees "Temporarily unavailable", my name and
      **Leave**, and nothing about money. Don't leave yet. Unlock it (step 10).
- [ ] **13. Trial ended, and an invitation to a locked organization.** The second account creates `Test C` (its own trial) and
      invites me. Lock it with this SQL: its owner sees "Trial ended" with **Pay**. I accept the invitation: only the message
      shows, and the invitation stays.

    ```sql
    UPDATE "organizationSubscription" SET "trialEndsAt" = now() - interval '1 day'
    WHERE "organizationId" = (SELECT "id" FROM "organization" WHERE "name" = 'Test C');
    ```

    Run it again with `now() + interval '10 days'` and accept again: now it works. With `interval '2 days'` its owner sees "Free
    trial · 2 days left" with the red warning, on the card and in Settings.

- [ ] **14. The delete question.** `Test A` > Settings > Delete organization: it says that the subscription is cancelled too, and
      continues after a restore. Press Cancel.
- [ ] **15. Transfer ownership.** Transfer `Test B` to the second account. The question says that my card won't be charged, and
      until when they have to pay. Confirm: they see "Open until" and **Pay**, I see nothing about money anymore.
- [ ] **16. Leave while locked, as a team lead.** The second account makes me the lead of a team in `Test B`. Lock it with the SQL
      of step 13, with the name `Test B`. **Leave** works, and the team belongs to the second account.
- [ ] **17. Delete and restore.** Delete `Test A`, then restore it. It is open again, and Settings still shows **Manage billing**.
- [ ] **18. Old organizations.** One from before payments has no Subscription section, no "Free trial", no "Open until", and nothing about money in
      its delete question.

### Host sign-in (Better Auth) on Render

- [ ] Push this project to GitHub.
- [ ] Render > New > Web Service > this repo. Language **Node** (it has Bun). Build command: `bun install --frozen-lockfile`. Start
      command: `bun run auth:start`. Health check path: `/api/auth/ok`.
- [ ] Environment: the same variables as in `.env`, but `EXPO_PUBLIC_BETTER_AUTH_URL` is `https://auth.pulsoup.com` and
      `EXPO_PUBLIC_RUST_API_URL` is `https://pulsoup-backend.onrender.com`. `BETTER_AUTH_SECRET` must stay the same as in `.env`
      while both use the same database.
- [ ] Custom domain `auth.pulsoup.com` in the service's settings, with the CNAME record it asks for.
- [ ] Google Cloud: add the redirect `https://auth.pulsoup.com/api/auth/callback/google`.
- [ ] `https://auth.pulsoup.com/api/auth/ok` shows `{"ok":true}`.
- [ ] Only then: `BETTER_AUTH_URL` of the Rust backend on Render becomes `https://auth.pulsoup.com`.

### Later, before the release

- [ ] Show the monthly price on the create screen ("14 days free" and "Needs a subscription"), once it's decided.
- [ ] The website's button back to the app must open exactly `pulsoup://`. Try it in a development build: Expo Go can't open it.
- [ ] Everything under "Before going live" in the backend's `docs/TODO.md`.

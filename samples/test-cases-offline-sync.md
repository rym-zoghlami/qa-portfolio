# Sample: test cases for the offline queue

*Generic examples, written the way I write them for the team.*

| ID | Title | Preconditions | Steps | Expected result | Priority |
|---|---|---|---|---|---|
| OFF-01 | Action done offline is synced with its real time | Task assigned to the user, app online | 1. Turn on airplane mode, wait for the offline banner<br>2. Start the task at T0<br>3. Stay offline 3 min<br>4. Go back online | Banner shows "1 waiting", then it syncs by itself. Server `startedAt` = T0 (not the sync time) with an "offline" flag. The timer does not jump back. | P1 |
| OFF-02 | Long outage, app killed | As OFF-01 | 1. Start the task offline<br>2. Swipe the app away, screen off, 15 min<br>3. Reopen the app, go back online | The queued action is still there and is synced. Nothing is lost. | P1 |
| OFF-03 | Action refused by the server after reconnect | Task assigned to A | 1. A goes offline and starts the task<br>2. A supervisor gives the task to B<br>3. A goes back online | A sees a clear refusal: what, which room, when, and why. The task does not disappear silently. The server state is unchanged. | P1 |
| OFF-04 | Session expired while offline | Session about to expire | 1. Queue 2 actions offline<br>2. Wait until the token expires<br>3. Go back online | The app says "Session ended – sign in" (not "Offline"). After sign-in, the queue is replayed under the same user. Sign-in works the first time. | P1 |
| OFF-05 | Two banners never stack | Offline with 1 queued action | 1. Look at each main screen | Only one banner, naming the state ("No network" / "Server unreachable"). | P2 |
| OFF-06 | Server down, network up | Wi-Fi on, API unreachable | 1. Pull to refresh | "Server unreachable", the cached list stays. Never "All done, no tasks". | P2 |
| OFF-07 | Accessibility of the offline banner | TalkBack on | 1. Go offline | The banner is announced and has a label. | P3 |

**Checks at 3 levels for each case:** the screen, the phone's local queue (debug export) and the server (API + audit log).

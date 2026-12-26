# Connect the apps to the server

**Goal:** both apps get their stocks, charts and live prices from our server instead of dummy data.

**Approach:**

1. `packages/shared` gets two small parts: one that loads stocks and history, and one that keeps the price socket open. Everything the server sends is checked with the Zod schemas before it is used. The server and its message format don't change.
2. Each app passes in one server address, used for both requests and the socket. It comes from `NEXT_PUBLIC_SERVER_URL` and `EXPO_PUBLIC_SERVER_URL`, listed in a `.env.example` in each app. Without one, the apps look for the server on the computer they are developed on.
3. Charts are stored separately for real and simulated prices, so one can never show up as the other.
4. The dummy data is deleted. The screens stay as they are.

**How the price socket behaves:**

| When                                        | What happens                                                                                                                                                     |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The stock list has loaded                   | It connects and asks for those stocks                                                                                                                            |
| The connection drops                        | It tries again after about 1 second, then waits longer each time, up to 30. The waits vary a little, so the apps don't all return at once after a server restart |
| Nothing arrives for 30 seconds              | It reconnects, even if it was still connecting. A phone that changes network isn't always told, and some price normally changes every second                     |
| Prices arrive again after a lost connection | The label goes back to normal, and the charts on screen load again to fill the gap                                                                               |
| The app or browser tab is in the background | It disconnects. When you come back, it reconnects straight away, and the label says "Reconnecting" until current prices arrive                                   |
| Prices switch between real and simulated    | The label changes, and the old chart is replaced by the loading shape until the new one arrives                                                                  |

**What can go wrong:**

- The server is off, answers with an error, or sends a list or chart in the wrong shape: the "Try again" message that is already built
- The stock list can't load: the label says "Not connected". The website tries again by itself when the internet returns
- A request takes more than 10 seconds: it counts as failed. A failed request is tried once more, so "Try again" shows after about 20 seconds at most
- Too many requests from one address: the server refuses them for up to a minute, and they count as failed
- The connection is lost while prices are on screen: they stay, and the label says "Reconnecting", or "Simulated, reconnecting"
- A socket message in the wrong shape: it is ignored, and the app keeps working

**Not included:** real prices, which came [in the next step](real-prices.md).

**Tests:** the shared code gets tests with a fake server, a fake socket and a fake clock, so they need no internet and no waiting. The screens were checked by hand at first. Playwright now tests the website and Jest tests the phone app.

**Done when:**

- [x] Both apps show the same prices from the server
- [x] Every period looks right and zooms smoothly with the server's prices, which have fewer points than the dummy ones
- [x] Stopping and starting the server shows the reconnecting label, then both apps carry on by themselves
- [x] The phone disconnects in the background and catches up when it returns
- [ ] Each row in the table, and each failure above, has a test
- [x] No dummy data is left

**Result:** checked by hand on the website and an Android emulator, and later on an iPhone and a Samsung phone. The loading shape when prices switch between real and simulated still has no test.

**Pull requests:** the shared code with its tests first, then both apps using it.

**New packages:** `expo-constants`, so a phone can find the computer that runs the server. Expo already installs it, so nothing new is downloaded.

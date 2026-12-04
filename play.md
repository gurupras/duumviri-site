---
icon: shaking-hands
---

# Play together

Both players need the same release of Duumviri.

## Host

1. In the main menu, choose **Play together**, then **Host a game**.
2. Tell the other player one of the addresses shown.
3. **Choose a city**: start a mission or load a saved game. You can play while you wait.

While in a city, choose **File**, then **Play together**, to see this screen again.

## Join

1. In the main menu, choose **Play together**.
2. Type the host's address and choose **Join**.

## Over the internet

The host listens on TCP port 7733. On one home network, the first address shown is the one to type.
Between homes, put both computers on a VPN such as [Tailscale](https://tailscale.com) and type the
host's VPN address.

::: danger Do not forward the port
There is no password and no encryption yet: anyone who can reach the host's port can join.
:::

## Who controls what

- Both players build, and each can undo their own last build.
- Pause and game speed are shared. Opening a window does not stop time for the other player.
- Rotating the map turns both views.
- Saved games are kept by the host, and only the host can load a game or restart a mission.
- If the two cities ever differ, both are replaced with the host's.

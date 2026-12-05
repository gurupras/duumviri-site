---
icon: shaking-hands
---

# Play together

Both players need the same release of Duumviri.

## Over the internet, with a code

This needs a [play server](/server) that you or someone you trust runs.

**Host**

1. In the main menu, choose **Play together**, then **Network settings**. Enter the **Play server**
   and the **Server password**.
2. Go back and choose **Host a game**. Tell the other player the code shown, such as `K7Q-94MX`.
3. **Choose a city**: start a mission or load a saved game. You can play while you wait.

**Join**

1. In the main menu, choose **Play together**, then **Join with a code**.
2. The first time, enter the play server's address. You do not need its password.
3. Type the code, without the dash, and choose **Join**.

The two games check the code with each other and encrypt everything they send. They connect
directly if their networks allow it, and through the play server if not.

After three wrong tries from one place, the server lets nobody from there try that game again. The
host can press **New code**.

## By address

**Host**

1. In the main menu, choose **Play together**, then **Host a game**.
2. Tell the other player one of the addresses shown.

**Join**

1. In the main menu, choose **Play together**, then **Join by address**.
2. Type the host's address and choose **Join**.

The host listens on TCP port 7733. On one home network, the first address shown is the one to type.
Between homes, put both computers on a VPN such as [Tailscale](https://tailscale.com) and type the
host's VPN address.

::: danger Do not forward the port
Joining by address has no password and no encryption: anyone who can reach the host's port can join.
:::

While in a city, choose **File**, then **Play together**, to see the host's screen again.

## Who controls what

- Both players build, and each can undo their own last build.
- Pause and game speed are shared. Opening a window does not stop time for the other player.
- Each of you rotates your own view of the map. Your partner’s view stays as it is.
- Saved games are kept by the host, and only the host can load a game or restart a mission.
- If the two cities ever differ, both are replaced with the host's.

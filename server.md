---
icon: server-rack
---

# Play server

The play server lets two players meet over the internet with a short code. The host's game shows the
code, the other player types it, and the two games connect directly where their networks allow it
and through the server where they do not. Anyone can run a server. It is one program with no
database and no accounts, and it cannot read what the two games send each other.

It is needed by Duumviri 0.3.0 and later. Use server version 0.1.1 or later.

| System | Download |
| --- | --- |
| Linux, x86-64 | [duumviri-server-linux-amd64](https://github.com/gurupras/duumviri-server/releases/latest/download/duumviri-server-linux-amd64) |
| Linux, arm64 | [duumviri-server-linux-arm64](https://github.com/gurupras/duumviri-server/releases/latest/download/duumviri-server-linux-arm64) |
| macOS, Apple silicon | [duumviri-server-darwin-arm64](https://github.com/gurupras/duumviri-server/releases/latest/download/duumviri-server-darwin-arm64) |
| macOS, Intel | [duumviri-server-darwin-amd64](https://github.com/gurupras/duumviri-server/releases/latest/download/duumviri-server-darwin-amd64) |
| Windows, x86-64 | [duumviri-server-windows-amd64.exe](https://github.com/gurupras/duumviri-server/releases/latest/download/duumviri-server-windows-amd64.exe) |
| Windows, arm64 | [duumviri-server-windows-arm64.exe](https://github.com/gurupras/duumviri-server/releases/latest/download/duumviri-server-windows-arm64.exe) |

## Running one

Open UDP port 7734, in your provider's firewall too. Then run, for example:

```sh
chmod +x duumviri-server-linux-amd64
./duumviri-server-linux-amd64 --total-rate 4194304
```

`--total-rate` caps what the server relays for all games together, here 4 MiB/s in each direction.
On first start the server writes a password to `duumviri-server.password`. Give hosts the server's
address and the password. Guests need only the address and the game's code.

Its limits and a systemd unit are described at
[duumviri-server on GitHub](https://github.com/gurupras/duumviri-server).

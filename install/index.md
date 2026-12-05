---
icon: trowel
---

# Install

## You need Caesar III

Duumviri uses the graphics, sounds and maps of your own copy of Caesar III, patched to version
1.0.1.0. If the game says the patch is missing, see
[Julius's notes on patches](https://github.com/bvschaik/julius/wiki/Patches).

Saves go into the Caesar III folder, so you must be able to write there.

## Windows

1. Save `duumviri.exe` in a folder of its own, or in your Caesar III folder.
2. Run it. In a folder of its own, it asks where Caesar III is.

It unpacks the files it carries into `%LOCALAPPDATA%\Duumviri`. The program is not signed, so
Windows may warn you: choose **More info**, then **Run anyway**. When you first host a game, allow
it through the firewall on your private network.

## Linux

```sh
chmod +x Duumviri.AppImage
./Duumviri.AppImage /path/to/Caesar3
```

AppImages need FUSE 2 (the `libfuse2` or `libfuse2t64` package on Debian and Ubuntu).

## macOS

1. Open `Duumviri.dmg` and copy the app, named `augustus`, to Applications.
2. The app is not notarized, so macOS blocks the first start. Open **System Settings**,
   **Privacy & Security**, and choose **Open Anyway**.
3. Point it to your Caesar III folder.

## Maps and manual

The maps that come with Duumviri are added to your own maps and saved games when the main menu
first opens. A file of yours with the same name is left as it is. The
[manual](https://github.com/gurupras/duumviri/tree/main/res/manual) is on GitHub.

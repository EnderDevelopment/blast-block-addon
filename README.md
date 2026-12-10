# BlastBlock — Minecraft Bedrock Challenge Add-on

BlastBlock (Explosive Mining Challenge) is a Minecraft Bedrock Edition behavior pack add-on that turns normal mining into a random challenge: every time a player breaks a block, there is a 15% chance that the block explodes with a radius-5 blast. The explosion is created through the official Minecraft Script API (`@minecraft/server`), does not destroy other blocks, does not start fire, and the player gets a chat warning that the block was unstable. The add-on works automatically in every dimension and for every player, needs no cheats or experimental toggles, and the chance, blast radius and blast behavior can be tuned by editing a few constants in one small script file.

## Install

1. Download this repository (Code > Download ZIP) or clone it, and unpack it if needed. You get a folder named `ExplosiveMining_BP`.
2. Install the behavior pack using one of these two options:
   - **Option A — folder copy:**
     1. Open your `com.mojang` folder:
        - Windows: `%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang`
        - Android: `Android/data/com.mojang.minecraftpe/files/games/com.mojang`
     2. Copy `ExplosiveMining_BP` into the `development_behavior_packs` folder inside `com.mojang`.
   - **Option B — one-click import:**
     1. Compress the `ExplosiveMining_BP` folder into a ZIP archive.
     2. Rename the archive to `ExplosiveMining.mcaddon`.
     3. Open the `.mcaddon` file; Minecraft imports it automatically.
3. Fully restart Minecraft so the pack is loaded.

## Use

1. Start Minecraft Bedrock Edition.
2. Create a new world or edit an existing one.
3. In the world settings, open Add-Ons > Behavior Packs, select **Explosive Mining Challenge** (this is the pack name shown in-game) under Available packs and activate it.
4. Start the world and mine as usual. Each block you break has a 15% chance to explode: you see and hear the blast and receive the chat message `Boom! That block was unstable...`. The blast does not destroy blocks and does not start fire.
5. Optional tuning: open `ExplosiveMining_BP/scripts/main.js` and edit the constants at the top:
   - `EXPLOSION_CHANCE` — probability per broken block (default `0.15` = 15%).
   - `EXPLOSION_RADIUS` — blast radius (default `5`).
   - `EXPLOSION_BREAKS_BLOCKS` — set to `true` to let the blast destroy blocks (default `false`).
   - `EXPLOSION_STARTS_FIRE` — set to `true` to allow fire (default `false`).

   Save the file, reinstall or re-import the pack if you changed a copy, and reload the world to apply the new values.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/b81cb194-92bd-482b-bca8-63dfc472f6bf?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=b81cb194-92bd-482b-bca8-63dfc472f6bf

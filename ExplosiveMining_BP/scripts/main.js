import { world, system } from "@minecraft/server";

const EXPLOSION_CHANCE = 0.15;
const EXPLOSION_RADIUS = 5;
const EXPLOSION_BREAKS_BLOCKS = false;
const EXPLOSION_STARTS_FIRE = false;

world.afterEvents.playerBreakBlock.subscribe((event) => {
  if (Math.random() >= EXPLOSION_CHANCE) return;

  const player = event.player;
  const block = event.block;
  const center = {
    x: block.location.x + 0.5,
    y: block.location.y + 0.5,
    z: block.location.z + 0.5
  };
  const dimension = player.dimension;

  system.run(() => {
    dimension.createExplosion(center, EXPLOSION_RADIUS, {
      breaksBlocks: EXPLOSION_BREAKS_BLOCKS,
      causesFire: EXPLOSION_STARTS_FIRE,
      source: player
    });
    player.sendMessage("§cBoom! That block was unstable...");
  });
});

// JAMP - Apotheosis World Tiers normally lower each player's Apothic Enchanting max Eterna
// (Haven 30, Frontier 45, Ascent 60, Summit 75, Pinnacle 100). Only Apothic's table reads that limit, so it
// held back that one enchanting path and nothing else. The tier files in kubejs/data/apotheosis/tier_augments
// switch the limit off for tier changes from now on; this removes the limit players already carry
// (Apotheosis saves it on the player once), every time they log in.
const $JampBuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $JampResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

function jampClearTierEterna(player) {
  let holder = $JampBuiltInRegistries.ATTRIBUTE.getHolder($JampResourceLocation.parse('apothic_enchanting:max_eterna'))
  if (!holder.isPresent()) return 0
  let inst = player.getAttribute(holder.get())
  if (!inst) return 0
  let removed = 0
  for (let tier of ['haven', 'frontier', 'ascent', 'summit', 'pinnacle']) {
    // the signature picks the ResourceLocation version (plain removeModifier is ambiguous to KubeJS)
    if (inst['removeModifier(net.minecraft.resources.ResourceLocation)']($JampResourceLocation.parse('apotheosis:' + tier + '/max_eterna'))) removed++
  }
  return removed
}

PlayerEvents.loggedIn(event => {
  let removed = jampClearTierEterna(event.player)
  if (removed > 0) console.info('[JAMP] removed the World Tier Eterna limit from ' + event.player.username)
})

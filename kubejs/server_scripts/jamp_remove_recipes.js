// JAMP - recipe removals: if you can't obtain it, you can't craft it (admins can still /give it).
//  - Applied Energistics 2: every recipe that makes an AE2 item, from any mod (meteorites are off).
//  - Every recipe from another mod that needs AE2 parts (MASS terminals and buses, MineColonies
//    Compatibility's Citizen Terminal, Ender IO ME conduits, Modern Industrialization ME wire, ...).
//    Modern Industrialization's whole AE2 add-on folder goes too: once ME wire is out of the tags, its
//    "wire + dye" recipes were left as "dye alone makes ME wire".
//  - Mystical Agriculture's AE2 crops (Certus Quartz, Fluix, Sky Stone seeds and essence).
//  - Any recipe that makes a creative-only item (Botania's creative pool and corporea spark, ...).
//  - Draconic Evolution's Awakened Draconium Dust: nothing makes it, so its smelting recipe goes too. Awakened
//    ingots come from the fusion-crafted block (craft it apart) or Mystical Agriculture nuggets.
// AE2 itself stays installed only because MASS requires it.

ServerEvents.recipes(event => {
  const creativeItem = /"(item|id|result)"\s*:\s*"[a-z0-9_.-]+:[a-z0-9_/.-]*creative/
  const maAe2Crop = /mysticalagriculture:(certus_quartz|fluix|sky_stone)_(seeds|essence)/
  const remove = []
  event.forEachRecipe({}, r => {
    const id = String(r.getId())
    let json = ''
    try { json = String(r.json) } catch (e) { json = '' }
    if (id.indexOf('ae2:') == 0 || id.indexOf('modern_industrialization:compat/ae2/') == 0 || json.indexOf('"ae2:') >= 0
        || maAe2Crop.test(json) || creativeItem.test(json)) {
      remove.push(id)
    }
  })
  remove.forEach(id => event.remove({ id: id }))
  event.remove({ id: 'draconicevolution:components/awakened_draconium_ingot_from_dust' })
  console.info('[JAMP] removed ' + remove.length + ' recipes (AE2 and its bridges, Mystical Agriculture AE2 crops, creative items)')
})

// The same unobtainable items also come out of every item tag. Otherwise EMI still cycles them
// through any recipe slot that takes a tag (AE2 silicon showing up wherever a recipe asks for silicon).
ServerEvents.tags('item', event => {
  event.removeAllTagsFrom('@ae2',
    /^mysticalagriculture:(certus_quartz|fluix|sky_stone)_(seeds|essence)$/,
    /^modern_industrialization:([a-z_]+_)?me_wire$/,
    'mass:colony_terminal', 'mass:supercharged_export_bus', 'mass:supercharged_import_bus',
    'mass:me_architects_cutter', 'minecolonies_compatibility:citizen_terminal',
    'draconicevolution:awakened_draconium_dust')
  console.info('[JAMP] removed AE2 and its bridge items from item tags')
})

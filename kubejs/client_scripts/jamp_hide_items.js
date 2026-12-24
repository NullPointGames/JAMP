// JAMP - EMI / JEI item list tweaks

RecipeViewerEvents.removeEntries('item', event => {
  // Blood Magic's old Patchouli guide. It's a broken leftover; the working guide is the Modopedia one.
  event.remove(stack => stack.id == 'patchouli:guide_book' && stack.getComponentString().includes('bloodmagic:guide'))
  // The bare Modonomicon item with no book in it ("No book found for this item"). The real guidebooks stay.
  event.remove(stack => stack.id == 'modonomicon:modonomicon' && !String(stack.getComponentString()).includes('modonomicon:book_id'))
})

RecipeViewerEvents.addEntries('item', event => {
  // Modopedia keeps its guidebooks out of the creative search tab, so EMI never lists them. Add them back.
  event.add('modopedia:book[modopedia:book="bloodmagic:guide"]')
  event.add('modopedia:book[modopedia:book="enchanted:art_of_witchcraft"]')
})

RecipeViewerEvents.removeEntries('item', event => {
  // Creative-only items (creative controllers, creative energy cells, creative motors and so on).
  // Hidden from EMI to keep the list tidy: anything with "creative" in its item name. /give still works.
  event.remove(stack => {
    const name = String(stack.id).split(':')[1] || ''
    const hide = name.includes('creative')
    if (hide) console.info('[JAMP] hid creative item from EMI: ' + stack.id)
    return hide
  })
})

RecipeViewerEvents.removeEntries('item', event => {
  // Applied Energistics 2: meteorites are turned off (Structurify), so its presses, processors and
  // almost everything built from them can't be made. AE2 stays installed only because MASS needs it.
  event.remove(stack => String(stack.id).startsWith('ae2:'))
})

RecipeViewerEvents.removeEntries('item', event => {
  // Things from other mods that only exist to connect to AE2, or that grow AE2 materials. Their recipes
  // are removed in server_scripts/jamp_remove_recipes.js.
  const ids = ['mass:colony_terminal', 'mass:supercharged_export_bus', 'mass:supercharged_import_bus',
    'mass:me_architects_cutter', 'minecolonies_compatibility:citizen_terminal']
  const maCrop = /^mysticalagriculture:(certus_quartz|fluix|sky_stone)_(seeds|essence)$/
  const miWire = /^modern_industrialization:([a-z_]+_)?me_wire$/
  event.remove(stack => {
    const id = String(stack.id)
    if (ids.indexOf(id) >= 0 || maCrop.test(id) || miWire.test(id)) return true
    if (id == 'enderio:conduit') {
      const c = String(stack.getComponentString())
      return c.includes('enderio:me') || c.includes('enderio:dense_me')
    }
    return false
  })
})

RecipeViewerEvents.removeEntries('item', event => {
  // Admin, debug and test items that don't say "creative" in their id. None of them has a survival
  // recipe (checked against every mod in the pack). /give still works.
  const ids = [
    'sophisticatedbackpacks:infinity_upgrade', 'sophisticatedbackpacks:survival_infinity_upgrade',
    'sophisticatedstorage:infinity_upgrade', 'sophisticatedstorage:survival_infinity_upgrade',
    'sophisticatedstorage:debug_tool', 'storagedrawers:personal_key_unlock', 'pipez:infinity_upgrade',
    'buildcraftunofficial:debugger', 'zerocore:debugtool', 'ars_nouveau:debug', 'refinedstorage:debug_stick',
    'rftoolsbase:developers_delight', 'irons_spellbooks:dev_staff', 'create:handheld_worldshaper',
    'thaumaturge:thaumonomicon_cheat', 'twilightforest:glass_sword',
    'enchanted:infinity_egg', 'witchery:infinity_egg',
    // no recipe, and it only opens a guide mod (Project Intelligence) that doesn't exist for 1.21.1
    'draconicevolution:info_tablet',
    // nothing in the pack makes this dust (awakened ingots come from the fusion-crafted block)
    'draconicevolution:awakened_draconium_dust',
    // vanilla operator items
    'minecraft:command_block', 'minecraft:chain_command_block', 'minecraft:repeating_command_block',
    'minecraft:command_block_minecart', 'minecraft:structure_block', 'minecraft:structure_void',
    'minecraft:jigsaw', 'minecraft:barrier', 'minecraft:light', 'minecraft:debug_stick', 'minecraft:knowledge_book'
  ]
  // Occultism's debug spirits, debug miner and debug wand
  const occultismDebug = /^occultism:(debug_|miner_debug_)/
  event.remove(stack => {
    const id = String(stack.id)
    const hide = ids.indexOf(id) >= 0 || occultismDebug.test(id)
    if (hide) console.info('[JAMP] hid admin/debug item from EMI: ' + id)
    return hide
  })
})

RecipeViewerEvents.removeEntries('item', event => {
  // Productive Bees upgrades. They come along with ProductiveLib (Productive Metalworks needs it), but Productive
  // Bees isn't in the pack, so they do nothing. The foundry only uses Upgrade Base, Speed, Speedier and Stability.
  // Their recipes are removed in server_scripts/jamp_remove_recipes.js.
  const keep = ['productivelib:upgrade_base', 'productivelib:upgrade_time', 'productivelib:upgrade_time_2',
    'productivelib:upgrade_stability']
  event.remove(stack => {
    const id = String(stack.id)
    return id.startsWith('productivelib:upgrade_') && keep.indexOf(id) < 0
  })
})

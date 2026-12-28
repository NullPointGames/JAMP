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

RecipeViewerEvents.removeEntries('item', event => {
  // Things nothing in this pack gives you: no recipe, no chest, mob, trade, ritual or world gen. Either the mod only has them
  // in creative, never finished them, or their recipe needs a mod that isn't here. /give still works.
  // Found with Obtainable Descriptions (logs/obtainable-descriptions.txt), then checked by hand in the mods' data, books and code.
  const nothing = {
    'actuallyadditions': 'diamatine_crystal_cluster emeradic_crystal_cluster enori_crystal_cluster palis_crystal_cluster restonia_crystal_cluster ' +
      'void_crystal_cluster',
    'apotheosis': 'boss_summoner sigil_of_supremacy',
    'ars_additions': 'ancient_codex_entry lost_codex_entry memory_crystal ritual_chunk_loading',
    'ars_nouveau': 'planarium_projector',
    'astralsorcery': 'raw_starmetal_block',
    'bloodmagic': 'activationcrystalawakened bow_power_anointment_strong dungeon_tester growing_doubt nether_soil will_power_anointment',
    'botania': 'aesir_emblem asgardandelion coat_of_arms_parisian lens_storm pebble root water_bowl',
    'buildcraftunofficial': 'glob_of_oil guide_config power_tester volume_box',
    'createaddition': 'digital_adapter',
    'enchanted': 'condensed_fear focused_will ghost_of_the_light infernal_animus mellifluous_hunger',
    'enderio': 'confusing_powder',
    'evilcraft': 'poison_bottle redstone_grenade',
    'forbidden_arcanus': 'arcane_crystal_dust_speck aurealic_obsidian_skull corrupted_arcane_crystal corrupted_arcane_crystal_block ' +
      'corrupted_arcane_crystal_obelisk crescent_moon divine_pact draco_arcanus_axe draco_arcanus_hoe draco_arcanus_pickaxe ' +
      'draco_arcanus_scepter draco_arcanus_shovel draco_arcanus_staff draco_arcanus_sword essence_utrem_jar ' +
      'eternal_obsidian_skull mortem_boots mortem_chestplate mortem_helmet mortem_leggings soul_crimson_stone',
    'forsakenmagic': 'bloodthorn dragon_heart_golem_core_fire dragon_heart_golem_core_ice dragon_heart_golem_core_lightning heart_pillar_fire ' +
      'heart_pillar_ice heart_pillar_lightning heart_smelter_fire heart_smelter_ice heart_smelter_lightning rotten_envy_crystal ' +
      'rotten_gluttony_crystal rotten_greed_crystal rotten_lust_crystal rotten_pride_crystal rotten_sloth_crystal ' +
      'rotten_wrath_crystal smog_censer wyrmheart_brazier_fire wyrmheart_brazier_ice wyrmheart_brazier_lightning ' +
      'wand_cap_aeternium wand_cap_arsonist wand_cap_cincinnasite wand_cap_dragonsteel_fire wand_cap_dragonsteel_ice ' +
      'wand_cap_dragonsteel_lightning wand_cap_froststeel wand_cap_ichor wand_cap_lunatic wand_cap_shadow ' +
      'wand_cap_soul_stained_steel wand_cap_terminite wand_cap_thallasium wand_cap_titanite wand_cap_utherium wand_cap_voidic ' +
      'wand_cap_volucite wand_cap_zanite wand_rod_dragonbone wand_rod_dreadwood wand_rod_golden_beech wand_rod_grongle ' +
      'wand_rod_jellyshroom wand_rod_nebulous wand_rod_rubeus wand_rod_shadow_pine wand_rod_skyroot wand_rod_smogstem ' +
      'wand_rod_soulwood wand_rod_stellar wand_rod_thunder wand_rod_void_worm wand_rod_wildwood wand_rod_wisproot ' +
      'wand_rod_wither_bone',
    'functionalstorage': 'max_storage_upgrade',
    'georenouveau': 'allthemodium_geore_dowsing_rod allthemodium_geore_golem_charm ruby_geore_dowsing_rod sapphire_geore_dowsing_rod ' +
      'topaz_geore_dowsing_rod unobtainium_geore_dowsing_rod unobtainium_geore_golem_charm vibranium_geore_dowsing_rod ' +
      'vibranium_geore_golem_charm',
    'hexerei': 'broom_thruster_brush milk_bottle quicksilver_bottle',
    'industrialization_overdrive': 'me_fluid_input_hatch me_fluid_output_hatch me_item_input_hatch me_item_output_hatch',
    'mekanism': 'deepslate_silver_ore silver_ore',
    'mekmm': 'solar_heat_generator',
    'minecolonies': 'santa_hat scan_analyzer',
    'mob_grinding_utils': 'dark_oak_stone monocle',
    'occultism': 'ritual_dummy/custom_ritual_misc ritual_dummy/custom_ritual_possess ritual_dummy/custom_ritual_summon',
    'pneumaticcraft': 'air_conditioning_upgrade thaumcraft_upgrade',
    'rftoolsutility': 'teleport_probe',
    'silentgear': 'gear_smithing_table rough_rod trident_template',
    'starcatcher': 'missingno unknown_fish',
    'structurize': 'sceptertag',
    'thaumaturge': 'pillar_ancient pillar_arcane pillar_eldritch',
    'tinymultiblocklib': 'diamond_structure ghost_block_item simple_multiblock test_block',
    'twilightforest': 'alpha_yeti_boss_spawner antibuilder blue_force_field green_force_field hydra_boss_spawner knight_phantom_boss_spawner ' +
      'minoshroom_boss_spawner naga_boss_spawner orange_force_field pink_force_field snow_queen_boss_spawner ' +
      'ur_ghast_boss_spawner',
    'witchery': 'dream_weaver_of_intensity',
    'supplementaries': 'cannon_boat_mangrove domum_ornamentum/way_sign_cactus domum_ornamentum/way_sign_cactus_extra enchanted/way_sign_alder ' +
      'enchanted/way_sign_hawthorn enchanted/way_sign_rowan evilcraft/way_sign_undead forbidden_arcanus/way_sign_aurum ' +
      'forbidden_arcanus/way_sign_edelwood forbidden_arcanus/way_sign_fungyss forestry/cannon_boat_mahogany ' +
      'forestry/cannon_boat_willow forestry/way_sign_mahogany forestry/way_sign_willow forsakenmagic/way_sign_taint ' +
      'integrateddynamics/way_sign_menril silentgear/way_sign_netherwood thaumaturge/way_sign_greatwood ' +
      'thaumaturge/way_sign_silverwood way_sign_mangrove'
  }
  const ids = {}
  Object.keys(nothing).forEach(mod => nothing[mod].split(' ').forEach(name => { ids[mod + ':' + name] = true }))
  // Way signs of woods Supplementaries has no recipe for
  const signs = /^supplementaries:(botania\/way_sign_.+|forestry\/way_sign_.+_fireproof)$/
  // Spawn eggs of bosses. The other mobs drop theirs to a weapon with Capturing, bosses don't.
  const eggs = /^(minecraft:(warden|elder_guardian|wither|ender_dragon)|twilightforest:(alpha_yeti|hydra|knight_phantom|lich|minoshroom|naga|snow_queen|ur_ghast)|create_thaumaturgy:brass_colossus|thaumaturgicconcilium:(crimson_bloodletter|crimson_duelist|crimson_seer|dope_squid|golem_bydlo|red_powered_mind)|witchery:(alder_ent|baba_yaga|death|ent|hawthorn_ent|horned_huntsman)|quark:forgotten_pirate)_spawn_egg$/
  // Books without a text in them. The real ones carry the name of their text along.
  const books = /^modonomicon:(leaflet|modonomicon_(blue|green|purple|red))$/
  event.remove(stack => {
    const id = String(stack.id)
    if (ids[id] === true || signs.test(id) || eggs.test(id)) return true
    if (books.test(id)) return !String(stack.getComponentString()).includes('modonomicon:book_id')
    if (id == 'guideme:guide') return !String(stack.getComponentString()).includes('guideme:guide_id')
    return false
  })
})

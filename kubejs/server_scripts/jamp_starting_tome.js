// JAMP - Starting Akashic Tome
// New players get one Akashic Tome that already holds the guidebooks the pack hands out
// on first join, instead of six loose books. Runs once per player.

const JAMP_START_BOOKS = [
  'silentgear:material_book',
  'modern_industrialization:guidebook',
  'integrateddynamics:on_the_dynamics_of_integration',
  'forestry:foresters_manual',
  'astralsorcery:tome',
  'ars_nouveau:worn_notebook'
]

// Exact contents copied from a tome built in-game, so it works the same as one a player makes.
const JAMP_TOME_CONTENT = "[{id: \"silentgear:material_book\", count: 1, components: {\"minecraft:custom_name\": '{\"extra\":[\" (\",{\"color\":\"green\",\"text\":\"Material Book\"},\")\"],\"translate\":\"item.akashictome.tome\"}', \"akashictome:og_display_name\": '{\"translate\":\"item.silentgear.material_book\"}', \"akashictome:custom_tome_name\": '{\"translate\":\"item.akashictome.tome\"}', \"akashictome:defined_mod\": \"silentgear\", \"akashictome:is_morphed\": 1b}}, {id: \"modern_industrialization:guidebook\", count: 1, components: {\"minecraft:custom_name\": '{\"extra\":[\" (\",{\"color\":\"green\",\"text\":\"MI Guidebook\"},\")\"],\"translate\":\"item.akashictome.tome\"}', \"akashictome:og_display_name\": '{\"translate\":\"item.modern_industrialization.guidebook\"}', \"akashictome:custom_tome_name\": '{\"translate\":\"item.akashictome.tome\"}', \"akashictome:defined_mod\": \"modern_industrialization\", \"akashictome:is_morphed\": 1b}}, {id: \"integrateddynamics:on_the_dynamics_of_integration\", count: 1, components: {\"minecraft:custom_name\": '{\"extra\":[\" (\",{\"color\":\"green\",\"text\":\"On the Dynamics of Integration\"},\")\"],\"translate\":\"item.akashictome.tome\"}', \"akashictome:og_display_name\": '{\"translate\":\"item.integrateddynamics.on_the_dynamics_of_integration\"}', \"akashictome:custom_tome_name\": '{\"translate\":\"item.akashictome.tome\"}', \"akashictome:defined_mod\": \"integratedtunnels\", \"akashictome:is_morphed\": 1b}}, {id: \"forestry:foresters_manual\", count: 1, components: {\"minecraft:custom_name\": '{\"extra\":[\" (\",{\"color\":\"green\",\"text\":\"Forester\\'s Manual\"},\")\"],\"translate\":\"item.akashictome.tome\"}', \"akashictome:og_display_name\": '{\"translate\":\"item.forestry.foresters_manual\"}', \"akashictome:custom_tome_name\": '{\"translate\":\"item.akashictome.tome\"}', \"akashictome:defined_mod\": \"forestry\", \"akashictome:is_morphed\": 1b}}, {id: \"astralsorcery:tome\", count: 1, components: {\"minecraft:custom_name\": '{\"extra\":[\" (\",{\"color\":\"green\",\"text\":\"Tome\"},\")\"],\"translate\":\"item.akashictome.tome\"}', \"akashictome:og_display_name\": '{\"translate\":\"item.astralsorcery.tome\"}', \"akashictome:custom_tome_name\": '{\"translate\":\"item.akashictome.tome\"}', \"akashictome:defined_mod\": \"astralsorcery\", \"akashictome:is_morphed\": 1b}}, {id: \"ars_nouveau:worn_notebook\", count: 1, components: {\"minecraft:custom_name\": '{\"extra\":[\" (\",{\"color\":\"green\",\"text\":\"Tattered Tome\"},\")\"],\"translate\":\"item.akashictome.tome\"}', \"akashictome:og_display_name\": '{\"translate\":\"item.ars_nouveau.worn_notebook\"}', \"akashictome:custom_tome_name\": '{\"translate\":\"item.akashictome.tome\"}', \"akashictome:defined_mod\": \"ars_nouveau\", \"akashictome:is_morphed\": 1b}}]"

PlayerEvents.loggedIn(event => {
  const player = event.player
  if (player.persistentData.getBoolean('jamp_starting_tome')) return

  // Wait 2 seconds so every mod has finished handing out its book first.
  player.server.scheduleInTicks(40, () => {
    if (player.isRemoved()) return // left before it fired; try again next login
    const server = player.server
    const name = player.username
    JAMP_START_BOOKS.forEach(id => server.runCommandSilent('clear ' + name + ' ' + id))
    server.runCommandSilent('give ' + name + ' akashictome:tome[akashictome:tool_content=' + JAMP_TOME_CONTENT + ']')
    player.persistentData.putBoolean('jamp_starting_tome', true)
  })
})

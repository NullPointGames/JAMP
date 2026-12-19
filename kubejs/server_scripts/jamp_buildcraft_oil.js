// JAMP: other mods' oil -> BuildCraft oil, 1 bucket for 1 bucket, in a Create Mixer (no heat needed).
// BuildCraft Redux's engines and distiller only take BuildCraft's own oil (they ignore oil tags), and its
// oil springs only spawn in brand-new chunks. This lets the pack's other oil feed BuildCraft instead:
//  - anything tagged c:crude_oil: PneumaticCraft oil, Immersive Petroleum crude oil, Modern Industrialization crude oil
//  - Oritech oil (tagged c:oil, so it gets its own recipe)
// Does nothing if BuildCraft Redux or Create isn't installed.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('buildcraftunofficial') || !Platform.isLoaded('create')) return

  const toBuildcraftOil = (name, input) => event.custom({
    type: 'create:mixing',
    ingredients: [input],
    results: [{ id: 'buildcraftunofficial:oil', amount: 1000 }]
  }).id(`jamp:buildcraft_oil/${name}`)

  toBuildcraftOil('from_crude_oil', { type: 'neoforge:tag', tag: 'c:crude_oil', amount: 1000 })
  if (Platform.isLoaded('oritech')) {
    toBuildcraftOil('from_oritech_oil', { type: 'neoforge:single', fluid: 'oritech:still_oil', amount: 1000 })
  }
  console.info('[JAMP] other mods\' oil can be mixed into BuildCraft oil')
})

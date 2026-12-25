// These Draconic Evolution blocks change mode (or give an item back) when you sneak + right-click with empty hands,
// which is the same click Carry On uses to pick blocks up. Keep Carry On off them so the click reaches the block.
ServerEvents.tags('block', event => {
  if (!Platform.isLoaded('draconicevolution')) return
  const ids = ['energy_pylon', 'potentiometer', 'dislocator_pedestal', 'placed_item',
    'basic_crafting_injector', 'wyvern_crafting_injector', 'awakened_crafting_injector', 'chaotic_crafting_injector']
  ;['basic', 'wyvern', 'draconic'].forEach(tier => ['io', 'relay', 'wireless'].forEach(kind => ids.push(`${tier}_${kind}_crystal`)))
  ids.forEach(id => event.add('carryon:block_blacklist', `draconicevolution:${id}`))
  console.info(`[JAMP] Carry On leaves ${ids.length} Draconic blocks alone`)
})

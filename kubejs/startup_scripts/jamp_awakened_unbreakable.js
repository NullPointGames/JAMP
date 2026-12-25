// JAMP - Awakened Supremium armor never breaks (needs a full game restart to apply)
// It takes a lot of work to make, so it shouldn't wear out. Supremium armor and below still lose durability.
// Mystical Agriculture already makes the Supremium and Awakened Supremium tools, weapons and bows unbreakable by itself.

ItemEvents.modification(event => {
  ['helmet', 'chestplate', 'leggings', 'boots'].forEach(piece => {
    event.modify('mysticalagriculture:awakened_supremium_' + piece, item => item.setUnbreakableWithTooltip())
  })
})

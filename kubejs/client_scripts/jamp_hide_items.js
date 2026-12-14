// JAMP - EMI / JEI item list tweaks

RecipeViewerEvents.removeEntries('item', event => {
  // Blood Magic's old Patchouli guide. It's a broken leftover; the working guide is the Modopedia one.
  event.remove(stack => stack.id == 'patchouli:guide_book' && stack.getComponentString().includes('bloodmagic:guide'))
})

RecipeViewerEvents.addEntries('item', event => {
  // Modopedia keeps its guidebooks out of the creative search tab, so EMI never lists them. Add them back.
  event.add('modopedia:book[modopedia:book="bloodmagic:guide"]')
  event.add('modopedia:book[modopedia:book="enchanted:art_of_witchcraft"]')
})

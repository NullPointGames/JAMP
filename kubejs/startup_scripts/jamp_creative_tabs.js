// JAMP - Creative tab tweaks (needs a full game restart to apply)

StartupEvents.modifyCreativeTab('bloodmagic:bloodmagic', event => {
  // Blood Magic's old Patchouli guide. It's a broken leftover; the working guide is the Modopedia one.
  event.remove(stack => stack.id == 'patchouli:guide_book' && stack.getComponentString().includes('bloodmagic:guide'))
})

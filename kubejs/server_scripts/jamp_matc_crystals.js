// JAMP: a higher-tier Mystical Agriculture infusion crystal also works for every lower essence tier.
// Example: a Tertium Crystal can make Tertium AND Prudentium essence.
// Lower crystals are untouched: an Inferium Crystal still only makes Prudentium essence.
ServerEvents.tags('item', event => {
  const tiers = ['inferium', 'prudentium', 'tertium', 'imperium', 'supremium']
  tiers.forEach((tier, i) => {
    tiers.slice(i + 1).forEach(higher => {
      event.add(`matc:infusion_crystals/${tier}`, `matc:${higher}_crystal`)
    })
  })
  console.info('[JAMP] higher MATC crystals now also work for lower essence tiers')
})

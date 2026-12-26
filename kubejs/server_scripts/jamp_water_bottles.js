// Lets an autocrafter fill glass bottles. The water bucket stays full, since water is free anyway.
ServerEvents.recipes(event => {
  event.shapeless('minecraft:potion[potion_contents={potion:"minecraft:water"}]', ['minecraft:water_bucket', 'minecraft:glass_bottle'])
    .keepIngredient('minecraft:water_bucket')
    .id('jamp:water_bottle')
})

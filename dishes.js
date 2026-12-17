// ✏️ EDIT THIS FILE to add your own dishes.
// - image: put a photo in the images/ folder and write its path, e.g. "images/carpaccio.jpg".
//   Leave it as "" to show a colored placeholder until you have a photo.
// - category: any word you like; filter buttons are created automatically.

const DISHES = [
  {
    title: "Tuna on Nori Crisps",
    category: "Raw Bar",
    image: "images/tuna-nori-crisps.jpg",
    summary: "Tuna poke with soy, sesame and shiso on a crisp of nori baked onto rice paper.",
    time: "Chips ahead + 15 min",
    serves: 11,
    ingredients: [
      "Nori sheets and Vietnamese rice paper (for the chips)",
      "400 g sashimi-grade tuna, 1 cm cubes, kept cold",
      "36 g soy sauce (start with 18 g)",
      "4 g sesame oil",
      "40 g onion, sliced very thin and diced",
      "9 g toasted sesame seeds",
      "Optional: 5 g lime juice, a few drops of citrus oleo, shiso ribbons, scallion",
      "Seaweed salad to serve (55 to 60 g per person)"
    ],
    steps: [
      "Press nori onto rice paper and bake until both are dry and crisp together. Cool on a rack for 30 min and store airtight at room temperature.",
      "Soak the onion in cold water for 5 min, drain and pat dry.",
      "Within 10 min of serving, dress the tuna with soy, sesame oil and onion. Fold in sesame seeds and shiso last.",
      "Spoon 30 to 40 g onto each chip at the last second and serve with seaweed salad."
    ]
  },
  {
    title: "Tuna Carpaccio",
    category: "Raw Bar",
    image: "images/tuna-carpaccio.jpg",
    summary: "Paper-thin tuna with homemade citrus ponzu and a nest of seaweed salad.",
    time: "1 hr",
    serves: 11,
    ingredients: [
      "30 to 40 g sashimi-grade tuna per plate",
      "Ponzu: 70 g soy sauce, 30 g lemon juice, 30 g lime juice",
      "Ponzu: 20 g citrus oleo (or 4 g sugar), 15 g water or shiitake soaking liquid",
      "Seaweed salad (goma wakame), a small mound per plate",
      "Olive oil and flaky salt (for the plain citrus version)"
    ],
    steps: [
      "Make the ponzu the morning of and chill it.",
      "Chill the tuna loin for 30 to 45 min and slice about 5 mm thick. Lay each slice between oiled parchment and press it out to 2 to 3 mm with the flat bottom of a bowl.",
      "Plate the tuna, dress with about 5 g ponzu per plate at the last second, and finish with a small mound of seaweed salad in the center."
    ]
  },
  {
    title: "Salmon Belly Hand Rolls",
    category: "Raw Bar",
    image: "images/salmon-hand-roll.jpg",
    summary: "Lightly cured salmon belly, seasoned sushi rice, shiso and cucumber in crisp nori.",
    time: "1 hr",
    serves: 11,
    ingredients: [
      "340 g sashimi-grade salmon belly (20 to 30 g per person)",
      "Light cure: salt and sugar 2:1, 2 g per 100 g fish",
      "400 g dry sushi rice",
      "Sushi vinegar for 400 g rice: 60 g rice vinegar, 25 g sugar, 6 g salt",
      "Nori sheets",
      "Shiso leaves, cucumber sticks",
      "Optional: avocado, ikura"
    ],
    steps: [
      "Cure the salmon in the fridge for 20 to 30 min, rinse briefly and pat very dry.",
      "Cut 1 x 1 x 6 to 8 cm batons with one pull of a sharp knife, wiping the blade between cuts. Keep cold.",
      "Warm the vinegar, sugar and salt to dissolve, fold into hot rice and fan it cool.",
      "Lay half a shiso leaf on the nori, add 30 to 40 g rice, salmon and cucumber, and roll at the last second so the nori stays crisp."
    ]
  },
  {
    title: "Miso Soup",
    category: "Soup",
    image: "",
    summary: "Dashi with sweet onion, silken tofu and shiitake, finished with scallion.",
    time: "25 min",
    serves: 11,
    ingredients: [
      "1.5 L water and 3 dashi packs (optional: 10 g bonito)",
      "2 medium onions, sliced thin",
      "400 g tofu, 1 cm cubes",
      "70 to 105 g miso (start with 70 g)",
      "Optional: 4 to 6 rehydrated dried shiitake, sliced, plus soaking liquid",
      "Scallion to finish"
    ],
    steps: [
      "Simmer the water with dashi packs for about 3 min, then remove the packs.",
      "Simmer the onions (and shiitake) for 5 min, then add tofu for 2 to 3 min.",
      "Turn the heat low or off. Whisk the miso with a ladle of hot dashi and stir it in, adding about 18 g at a time to taste.",
      "Never boil after adding miso. Stir before each ladle and finish with scallion."
    ]
  },
  {
    title: "Air Fryer Crispy Pork Belly Ssam",
    category: "Mains",
    image: "",
    summary: "Siu yuk-style crackling pork belly wrapped in lettuce with homemade ssamjang.",
    time: "12–24 hrs dry + 1 hr cook",
    serves: 12,
    ingredients: [
      "1500 g skin-on pork belly, kept whole",
      "Meat rub: 12 g kosher salt, 2 g five spice, 1.5 g white pepper, 3 g sugar",
      "Skin rub: 7 g baking powder, 6 g kosher salt, plus 6 g coarse salt before cooking",
      "Ssamjang: 110 g doenjang, 55 g gochujang, 13 g sesame oil, 15 g garlic (about 3 cloves), 12 to 25 g sugar, 15 g scallion",
      "To serve: butter and red leaf lettuce, shiso, sliced raw garlic, kimchi, pickled cucumber and daikon, rice"
    ],
    steps: [
      "Pat the belly dry and score the skin in lines 1 cm apart, through the skin only.",
      "Rub the meat sides with the meat rub and work a thin layer of skin rub into the score lines.",
      "Dry uncovered on a rack, skin up, in the fridge for 12 to 24 h until the skin is dry and tight.",
      "Brush off the powder, pat dry and sprinkle with coarse salt.",
      "Air fry skin up at 160 °C for 40 to 45 min, pouring off fat once or twice, then 200 °C for 15 to 20 min, checking every 5 min.",
      "Rest 10 min, flip skin down and cut into 2 cm pieces. Mix the ssamjang and rest it 20 to 30 min. Serve with lettuce and sides."
    ]
  },
  {
    title: "Lemon-Lime Sorbet",
    category: "Desserts",
    image: "images/sorbet.jpg",
    summary: "Bright, tart citrus sorbet with lemon-lime oleo, garnished with mint.",
    time: "2 hrs + freeze",
    serves: 11,
    ingredients: [
      "300 g sugar (part can be lemon-lime oleo or lemon sugar, weighed and subtracted)",
      "530 g water",
      "180 g lemon juice",
      "180 g lime juice",
      "Mint or candied peel to garnish"
    ],
    steps: [
      "Dissolve the sugar in the water over medium heat. Off the heat, steep any zest or lemon sugar for 15 to 20 min and strain.",
      "Stir in the juices, chill at least 2 h and taste cold.",
      "Freeze flat: 6+ h for the blender method, or about 24 h for the Ninja Creami (Sorbet program, re-spin with 15 to 30 g liquid).",
      "Adjust after spinning: oleo if too sour, juice if too sweet. Rest 5 to 10 min before scooping."
    ]
  },
  {
    title: "Coconut Ice Cream with Mango Sauce",
    wip: true, // shows a "WIP" badge; delete this line when the recipe is final
    category: "Desserts",
    image: "",
    summary: "Twice-frozen, twice-blended coconut milk ice cream quenelles with a tart mango sauce and jelly pucks.",
    time: "1.5 hrs + 6 hrs freezing",
    serves: "6–8",
    ingredients: [
      "Ice cream: 400 g full-fat unsweetened coconut milk (1 can)",
      "Ice cream: 60 g sugar (75 g if skipping the honey)",
      "Ice cream: 15 g honey or corn syrup",
      "Ice cream: 5 g vanilla extract, a pinch of salt",
      "Ice cream: up to 45 g extra coconut milk for blending",
      "Mango sauce: 240 g set mango jelly (dim sum mango pudding mix)",
      "Mango sauce: 120 g full-fat coconut milk, plus a splash to loosen",
      "Mango sauce: 6 g citric acid dissolved in 5 g warm water",
      "To serve: set mango jelly, cut into pucks",
      "Note: the mango pudding mix contains milk powder, so this is not lactose free"
    ],
    steps: [
      "Whisk the coconut milk, sugar, honey, vanilla and salt until the sugar dissolves. Chill about 1 hour.",
      "First freeze: pour thin onto a lined baking sheet and freeze until firm, 1.5 to 2 hours (3 to 5 hours in a shallow container).",
      "First blend: break into chunks and blend with an immersion blender, adding extra coconut milk 15 g at a time only as needed until smooth.",
      "Second freeze: pack into a container and refreeze 2 to 3 hours or overnight. Re-blend 3 to 4 hours before serving if it is icy or dense.",
      "Mango sauce: blend the jelly and coconut milk until completely smooth, loosening with a splash more coconut milk only if it is too thick to pour.",
      "Stir the dissolved citric acid into about 80% of the sauce and keep the rest plain. Taste both cold: add acid 0.5 g at a time if still too sweet, or blend in the plain portion if it overshoots. Chill 30 minutes.",
      "Temper the ice cream 10 to 15 minutes. Shape quenelles with two hot spoons onto a chilled tray and freeze 15 to 20 minutes.",
      "Serve with the mango jelly pucks and the sauce drizzled beside them. Keep the sauce off the jelly, since the acid can soften the gel."
    ]
  }
];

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
      "2 tbsp soy sauce (start with 1)",
      "1 tsp sesame oil",
      "1/4 cup onion, sliced very thin and diced",
      "1 tbsp toasted sesame seeds",
      "Optional: 1 tsp lime juice, a few drops of citrus oleo, shiso ribbons, scallion",
      "Seaweed salad to serve (55 to 60 g per person)"
    ],
    steps: [
      "Press nori onto rice paper and bake until both are dry and crisp together. Cool on a rack for 30 min and store airtight at room temperature.",
      "Soak the onion in cold water for 5 min, drain and pat dry.",
      "Within 10 min of serving, dress the tuna with soy, sesame oil and onion. Fold in sesame seeds and shiso last.",
      "Spoon a heaped tablespoon onto each chip at the last second and serve with seaweed salad."
    ]
  },
  {
    title: "Tuna Carpaccio",
    category: "Raw Bar",
    image: "images/tuna-carpaccio.jpg",
    summary: "Paper-thin tuna with homemade citrus ponzu and salted cucumber.",
    time: "1 hr",
    serves: 11,
    ingredients: [
      "30 to 40 g sashimi-grade tuna per plate",
      "Ponzu: 1/4 cup soy sauce, 2 tbsp lemon juice, 2 tbsp lime juice",
      "Ponzu: 1 tbsp citrus oleo (or 1 tsp sugar), 1 tbsp water or shiitake soaking liquid",
      "Cucumber, seeded and sliced 1 to 2 mm",
      "Olive oil and flaky salt (for the plain citrus version)"
    ],
    steps: [
      "Make the ponzu the morning of and chill it.",
      "Chill the tuna loin for 30 to 45 min and slice about 5 mm thick. Lay each slice between oiled parchment and press it out to 2 to 3 mm with the flat bottom of a bowl.",
      "Salt the cucumber slices for 10 min and pat dry.",
      "Plate the tuna, dress with about 1 tsp ponzu per plate at the last second, and finish with 2 or 3 cucumber slices."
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
      "0.75 lb sashimi-grade salmon belly (20 to 30 g per person)",
      "Light cure: salt and sugar 2:1, 2 g per 100 g fish",
      "2 cups dry sushi rice",
      "Per cup of rice: 2 tbsp rice vinegar, 1 tbsp sugar, 1/2 tsp salt",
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
      "1 block tofu (about 14 oz), 1 cm cubes",
      "4 to 6 tbsp miso",
      "Optional: 4 to 6 rehydrated dried shiitake, sliced, plus soaking liquid",
      "Scallion to finish"
    ],
    steps: [
      "Simmer the water with dashi packs for about 3 min, then remove the packs.",
      "Simmer the onions (and shiitake) for 5 min, then add tofu for 2 to 3 min.",
      "Turn the heat low or off. Whisk the miso with a ladle of hot dashi and stir it in, adding more a tablespoon at a time to taste.",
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
      "Ssamjang: 6 tbsp doenjang, 3 tbsp gochujang, 1 tbsp sesame oil, 3 garlic cloves, 1 to 2 tbsp sugar, 3 tbsp scallion",
      "To serve: butter and red leaf lettuce, shiso, sliced raw garlic, kimchi, pickled cucumber and daikon, rice"
    ],
    steps: [
      "Pat the belly dry and score the skin in lines 1 cm apart, through the skin only.",
      "Rub the meat sides with the meat rub and work a thin layer of skin rub into the score lines.",
      "Dry uncovered on a rack, skin up, in the fridge for 12 to 24 h until the skin is dry and tight.",
      "Brush off the powder, pat dry and sprinkle with coarse salt.",
      "Air fry skin up at 160 C (320 F) for 40 to 45 min, pouring off fat once or twice, then 200 C (400 F) for 15 to 20 min, checking every 5 min.",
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
      "1.5 cups sugar (part can be lemon-lime oleo or lemon sugar)",
      "2.25 cups water",
      "3/4 cup lemon juice",
      "3/4 cup lime juice",
      "Mint or candied peel to garnish"
    ],
    steps: [
      "Dissolve the sugar in the water over medium heat. Off the heat, steep any zest or lemon sugar for 15 to 20 min and strain.",
      "Stir in the juices, chill at least 2 h and taste cold.",
      "Freeze flat: 6+ h for the blender method, or about 24 h for the Ninja Creami (Sorbet program, re-spin with 1 to 2 tbsp liquid).",
      "Adjust after spinning: oleo if too sour, juice if too sweet. Rest 5 to 10 min before scooping."
    ]
  }
];

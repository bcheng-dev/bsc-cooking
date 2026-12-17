// ✏️ EDIT THIS FILE to add your own dishes.
// - image: put a photo in the images/ folder and write its path, e.g. "images/ramen.jpg".
//   Leave it as "" to show a colored placeholder until you have a photo.
// - category: any word you like; filter buttons are created automatically.

const DISHES = [
  {
    title: "Shoyu Ramen",
    category: "Mains",
    image: "",
    summary: "12-hour chicken broth, soy tare, soft-boiled marinated egg.",
    time: "12 hrs",
    serves: 4,
    ingredients: ["Chicken bones", "Kombu", "Soy sauce", "Mirin", "Fresh noodles", "Eggs", "Scallions"],
    steps: [
      "Simmer chicken bones with aromatics for 10–12 hours.",
      "Steep kombu and make the soy-mirin tare.",
      "Marinate soft-boiled eggs overnight.",
      "Cook noodles, combine tare and broth, and top."
    ]
  },
  {
    title: "Brown Butter Gnocchi",
    category: "Mains",
    image: "",
    summary: "Pillowy potato gnocchi with sage, brown butter and parmesan.",
    time: "1 hr",
    serves: 2,
    ingredients: ["Russet potatoes", "Flour", "Egg yolk", "Butter", "Sage", "Parmesan"],
    steps: [
      "Bake potatoes, then rice them while hot.",
      "Gently mix in flour and yolk; roll and cut.",
      "Boil until they float, then pan-fry in brown butter with sage."
    ]
  },
  {
    title: "Charred Corn Salad",
    category: "Sides",
    image: "",
    summary: "Smoky corn, lime, cotija, chili and lots of cilantro.",
    time: "20 min",
    serves: 4,
    ingredients: ["Corn", "Lime", "Cotija", "Chili powder", "Red onion", "Cilantro"],
    steps: [
      "Char corn in a dry cast-iron pan.",
      "Toss with lime, onion and chili.",
      "Finish with cotija and cilantro."
    ]
  },
  {
    title: "Sourdough Loaf",
    category: "Baking",
    image: "",
    summary: "Open crumb, crackly crust, 78% hydration.",
    time: "24 hrs",
    serves: 8,
    ingredients: ["Bread flour", "Whole wheat flour", "Water", "Levain", "Salt"],
    steps: [
      "Autolyse flour and water for 1 hour.",
      "Add levain and salt; stretch and fold over 4 hours.",
      "Shape, cold-proof overnight, bake in a Dutch oven."
    ]
  },
  {
    title: "Miso Glazed Eggplant",
    category: "Sides",
    image: "",
    summary: "Silky roasted eggplant with a sweet-savory miso glaze.",
    time: "35 min",
    serves: 2,
    ingredients: ["Eggplant", "White miso", "Mirin", "Sugar", "Sesame seeds"],
    steps: [
      "Score and roast eggplant halves until tender.",
      "Brush with miso glaze and broil until bubbling.",
      "Garnish with sesame and scallion."
    ]
  },
  {
    title: "Lemon Tart",
    category: "Desserts",
    image: "",
    summary: "Buttery shortcrust and a bright, silky lemon curd.",
    time: "3 hrs",
    serves: 8,
    ingredients: ["Flour", "Butter", "Sugar", "Eggs", "Lemons"],
    steps: [
      "Make and blind-bake the shortcrust shell.",
      "Cook lemon curd gently until thick.",
      "Fill the shell and chill until set."
    ]
  }
];

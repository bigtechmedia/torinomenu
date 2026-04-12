// Dietary tags mapping for all 160 menu items
// Tags: "vegan", "gluten-free", "nut-free"

const dietaryTagsMap = {
  // ══ JUICES — all vegan, gluten-free, nut-free ══
  j1: ["vegan", "gluten-free", "nut-free"],
  j2: ["vegan", "gluten-free", "nut-free"],
  j3: ["vegan", "gluten-free", "nut-free"],
  j4: ["vegan", "gluten-free", "nut-free"],
  j5: ["vegan", "gluten-free", "nut-free"],

  // ══ SHAKES — all have dairy (not vegan), most gluten-free ══
  s1: ["gluten-free", "nut-free"],           // Fig & Honey – milk, honey
  s2: ["gluten-free"],                        // Roasted Almond – almonds
  s3: ["nut-free"],                           // Strawberry Cheesecake – graham cracker (gluten)
  s4: ["nut-free"],                           // Tiramisu – ladyfinger (gluten)
  s5: ["gluten-free", "nut-free"],           // Cotton Candy – milk, ice cream
  s6: ["vegan", "gluten-free"],              // Almond Milk Vegan – almond milk (tree nut)

  // ══ SMOOTHIES ══
  sm1: ["gluten-free", "nut-free"],          // Original Glow – yogurt, milk
  sm2: ["vegan", "gluten-free", "nut-free"], // OG Vitality – all veg/fruit
  sm3: ["gluten-free"],                       // OG Fresh Press – milk, almonds
  sm4: ["gluten-free", "nut-free"],          // OG Smooth Operator – milk
  sm5: ["gluten-free"],                       // Berry Smoothie – yogurt, almond milk
  sm6: ["vegan", "gluten-free", "nut-free"], // Tropical – coconut water, no dairy
  sm7: ["vegan", "gluten-free", "nut-free"], // Green – water, no dairy

  // ══ HOT COFFEE ══
  hc1: ["vegan", "gluten-free", "nut-free"], // Espresso
  hc2: ["vegan", "gluten-free", "nut-free"], // Long Black
  hc3: ["gluten-free", "nut-free"],          // Cappuccino – milk
  hc4: ["gluten-free", "nut-free"],          // Latte – milk
  hc5: ["gluten-free", "nut-free"],          // Flat White – milk
  hc6: ["gluten-free", "nut-free"],          // Cortado – milk
  hc7: ["gluten-free", "nut-free"],          // Mocha – milk, chocolate

  // ══ ICED COFFEE ══
  ic1: ["vegan", "gluten-free", "nut-free"], // Cold Brew
  ic2: ["vegan", "gluten-free", "nut-free"], // Cold Brew Rum Barrel
  ic3: ["vegan", "gluten-free", "nut-free"], // Cold Brew Whiskey Barrel
  ic4: ["vegan", "gluten-free", "nut-free"], // Cold Brew Tonic
  ic5: ["vegan", "gluten-free", "nut-free"], // Limelight
  ic6: ["gluten-free", "nut-free"],          // Vietnamese Coffee – condensed milk
  ic7: ["vegan", "gluten-free", "nut-free"], // Espresso Tonic
  ic8: ["vegan", "gluten-free", "nut-free"], // Iced Americano
  ic9: ["gluten-free", "nut-free"],          // Affogato – ice cream

  // ══ MANUAL BREWS — all black coffee ══
  mb1: ["vegan", "gluten-free", "nut-free"], // French Press
  mb2: ["vegan", "gluten-free", "nut-free"], // V60 Pour Over
  mb3: ["vegan", "gluten-free", "nut-free"], // Aeropress

  // ══ FRAPPES — all have milk ══
  f1: ["gluten-free", "nut-free"],           // Classic Frappe
  f2: ["gluten-free"],                        // Hazel Frappe – hazelnut
  f3: ["gluten-free", "nut-free"],           // Caramel Frappe
  f4: ["gluten-free", "nut-free"],           // Mocha Frappe
  f5: ["gluten-free", "nut-free"],           // Tall & Dark
  f6: ["gluten-free", "nut-free"],           // Coffee Shakes

  // ══ HOT CHOCOLATE — all have milk ══
  hch1: ["gluten-free", "nut-free"],         // Classic
  hch2: ["gluten-free"],                      // Hazel – hazelnut
  hch3: ["gluten-free", "nut-free"],         // Caramel
  hch4: ["gluten-free", "nut-free"],         // Cinnamon

  // ══ ICED LATTE — all have milk ══
  il1: ["gluten-free", "nut-free"],          // Classic
  il2: ["gluten-free", "nut-free"],          // Vanilla
  il3: ["gluten-free", "nut-free"],          // Mocha
  il4: ["gluten-free", "nut-free"],          // Caramel
  il5: ["gluten-free"],                       // Hazel – hazelnut

  // ══ SALADS ══
  sal1: ["vegan", "gluten-free", "nut-free"],  // Grape Ceviche
  sal2: ["gluten-free", "nut-free"],            // Mediterranean Chickpea – feta, paneer
  sal3: ["gluten-free", "nut-free"],            // Quinoa Paneer – paneer
  sal4: ["vegan", "gluten-free"],               // Thai Peanut Tofu – peanuts
  sal5: ["gluten-free", "nut-free"],            // Quinoa Halloumi – halloumi
  sal6: ["gluten-free"],                         // Fig Walnut Ricotta – ricotta, walnuts
  sal7: ["vegan", "gluten-free", "nut-free"],   // Avocado Quinoa Jewel

  // ══ BREADS — all contain gluten ══
  br1: ["nut-free"],              // Sourdough Cherry Tomato – mozzarella
  br2: [],                        // Sourdough Blueberry Brie – brie, walnuts
  br3: ["nut-free"],              // Focaccia Avocado Dill – cream cheese
  br4: ["vegan", "nut-free"],     // Focaccia Quinoa Avocado – no dairy in toppings
  br5: ["vegan", "nut-free"],     // Focaccia Beet Hummus – all plant-based
  br6: [],                        // Ciabatta Pesto Burrata – burrata, pine nuts
  br7: ["nut-free"],              // Brioche Truffle Mushroom – butter, parmesan
  br8: ["nut-free"],              // Brioche Paneer Pesto – paneer, mozzarella
  br9: ["nut-free"],              // Multigrain Pesto Veg – cheese

  // ══ CONTINENTAL ══
  ct1: ["nut-free"],              // Brioche Bruschetta – burrata (gluten: brioche)
  ct2: ["nut-free"],              // Chilli Cheese Garlic Bread – cheese (gluten)
  ct3: ["nut-free"],              // Roasted Tomatoes Bean Dip – cream cheese (gluten: bread)
  ct4: ["gluten-free"],           // Beetroot Goat Cheese – goat cheese, walnuts
  ct5: ["gluten-free", "nut-free"],  // British Jacket Potato – butter, cheese
  ct6: ["gluten-free", "nut-free"],  // Creamy Potato Bowl – yogurt
  ct7: ["nut-free"],              // Black Bean Burger – brioche bun (gluten)
  ct8: ["nut-free"],              // Stuffed Eggplant – mozzarella (gluten: bread)
  ct9: ["nut-free"],              // Churros Fries – flour dough (gluten)
  ct10: [],                       // Crunch Wrap – cheese, walnuts, tortilla (gluten)
  ct11: ["nut-free"],             // Sourdough Smash Burger – cheese (gluten)
  ct12: ["gluten-free", "nut-free"],  // Halloumi Tacos – corn tortillas, halloumi
  ct13: ["gluten-free", "nut-free"],  // Rice Paper Dumpling – rice paper, paneer
  ct14: ["vegan", "gluten-free", "nut-free"],  // Chimichurri Potatoes – chickpea mayo
  ct15: ["nut-free"],             // Crispy Schnitzel – breadcrumbs (gluten), paneer

  // ══ PASTA — all contain gluten (wheat pasta) ══
  pa1: ["nut-free"],              // DIY Pasta – parmesan
  pa2: ["nut-free"],              // Arrabiata – parmesan
  pa3: ["nut-free"],              // Alfredo – butter, cream, parmesan
  pa4: ["nut-free"],              // Mama Rose – cream, parmesan
  pa5: [],                        // Classic Pesto – pine nuts, parmesan
  pa6: ["nut-free"],              // Truffle Mushroom – cream, parmesan
  pa7: [],                        // Basil Pesto Pistachio – pistachios, parmesan
  pa8: ["nut-free"],              // Roasted Garlic Thyme – butter, parmesan
  pa9: ["nut-free"],              // Sundried Tomato – parmesan
  pa10: [],                       // Sicily – ricotta, pine nuts
  pa11: ["nut-free"],             // Cacio E Pepe – pecorino, parmesan
  pa12: ["nut-free"],             // Spinach Ricotta Ravioli – ricotta, cream
  pa13: [],                       // Rose Petal Ravioli – ricotta, chestnuts
  pa14: ["nut-free"],             // Chili Oil Garlic Butter – butter, parmesan
  pa15: ["nut-free"],             // Crispy Gnocchi – avocado mayo
  pa16: [],                       // Mushroom Chestnut Gnocchi – chestnuts, cheese
  pa17: ["nut-free"],             // Baked Cannelloni Spinach – ricotta, mozzarella
  pa18: ["nut-free"],             // Baked Cannelloni Buffalo – buffalo mozzarella

  // ══ PIZZA — all gluten (dough), all have cheese ══
  pz1: ["nut-free"],              // Pizza Pomodoro – mozzarella
  pz2: [],                        // Quattro Formaggi – walnuts, multiple cheeses
  pz3: ["nut-free"],              // Pizza Bianco – feta, olives

  // ══ RICE BOWLS ══
  rb1: ["gluten-free", "nut-free"],            // Greek Falafel – cottage cheese, rice
  rb2: ["gluten-free", "nut-free"],            // South American Chipotle – sour cream, rice
  rb3: ["vegan", "gluten-free"],               // Oriental – coconut milk, peanuts
  rb4: ["gluten-free", "nut-free"],            // California Sushi Bowl – cottage cheese

  // ══ CEVICHE ══
  ce1: ["gluten-free", "nut-free"],            // Mushroom – grana padano
  ce2: ["vegan", "gluten-free", "nut-free"],   // Corn & Avocado
  ce3: ["vegan", "gluten-free", "nut-free"],   // Criollo

  // ══ SUSHI ══
  su1: ["gluten-free", "nut-free"],            // Machu Roll – huancaína (cheese)
  su2: ["nut-free"],                            // Temoura Garden – panko (gluten), mayo
  su3: ["gluten-free", "nut-free"],            // Shiro Maki – cream cheese
  su4: ["nut-free"],                            // Spicy Tanuki – tempura crumbs (gluten), mayo
  su5: ["vegan", "gluten-free", "nut-free"],   // Quinoa Crisp – avocado, quinoa
  su6: [],                                      // Truffle Tempura – tempura (gluten), mayo, butter
  su7: ["vegan", "gluten-free", "nut-free"],   // Nigiri Verde Silk – avocado
  su8: ["gluten-free", "nut-free"],            // Nigiri Golden Cloud – cream cheese
  su9: ["vegan", "gluten-free", "nut-free"],   // Nigiri Sunset – peppers

  // ══ DIM SUM — wrappers contain wheat (not GF) ══
  ds1: ["vegan", "nut-free"],     // Edamame Truffle – no dairy
  ds2: ["vegan", "nut-free"],     // Glass Garden – no dairy
  ds3: ["vegan"],                  // Bangkok Silk – coconut, peanuts
  ds4: ["nut-free"],              // Umami Cloud – cream cheese
  ds5: ["vegan", "nut-free"],     // Midnight Garlic – no dairy
  ds6: ["nut-free"],              // Green Silk – cream cheese

  // ══ BAO — bun contains wheat (not GF) ══
  ba1: ["vegan", "nut-free"],     // Tempura Vegetable
  ba2: ["vegan", "nut-free"],     // Crispy Mushroom
  ba3: ["vegan"],                  // Peanut Tofu – peanuts

  // ══ SMALL PLATES ══
  sp1: ["vegan", "gluten-free", "nut-free"],   // Edamame Sea Salt
  sp2: ["vegan", "gluten-free", "nut-free"],   // Edamame Chilli Garlic
  sp3: ["gluten-free", "nut-free"],            // Edamame Parmesan Truffle – parmesan
  sp4: ["vegan", "gluten-free", "nut-free"],   // Radish Cake – rice flour
  sp5: ["nut-free"],                            // Mozzarella Corn Dog – batter (gluten)

  // ══ LARGE PLATES ══
  lp1: ["gluten-free", "nut-free"],            // Quinotto – cheese, quinoa
  lp2: ["vegan", "gluten-free", "nut-free"],   // Tteok-bokki – rice cakes, gochujang
  lp3: ["nut-free"],                            // Korean Ramen – egg, wheat noodles
  lp4: ["vegan"],                               // Dan Dan Noodles – wheat noodles, peanuts

  // ══ CURRIES ══
  cu1: ["vegan", "gluten-free", "nut-free"],   // Green Curry – coconut milk
  cu2: ["vegan", "gluten-free", "nut-free"],   // Balinese Curry – coconut milk, tofu
  cu3: ["vegan", "gluten-free", "nut-free"],   // Khaupak Green Curry
  cu4: ["gluten-free", "nut-free"],            // Formation Rice – raita (yogurt)

  // ══ STAPLES ══
  st1: ["vegan", "gluten-free", "nut-free"],   // Japchae – sweet potato noodles
  st2: ["nut-free"],                            // Pan Fried Noodles – egg noodles

  // ══ DESSERTS — most have dairy, eggs, flour ══
  de1: ["nut-free"],              // Bali's Sunrise – cream, chocolate
  de2: ["nut-free"],              // Forest Cherry – milk chocolate, cream
  de3: ["nut-free"],              // Mastic Mushroom – cream cheese, biscuit
  de4: [],                        // Choco Bliss – cream, almonds
  de5: ["nut-free"],              // Crimson Core – white chocolate, pastry
  de6: [],                        // Ferrero Rocher – hazelnuts
  de7: [],                        // Sticky Toffee – almonds, cashews, ice cream
  de8: [],                        // Pistachio Tiramisu – pistachios, mascarpone
  de9: ["nut-free"],              // Mango Tiramisu – mascarpone
  de10: ["nut-free"],             // Tiramisu Cannelloni – mascarpone
  de11: ["nut-free"],             // Vanilla Brûlée Bomboloni – eggs, butter
  de12: [],                       // Brioche French Toast – nuts, cream cheese
  de13: ["nut-free"],             // Classic Fudgy Brownie – butter, eggs
  de14: [],                       // Peanut Butter Brownie – peanut butter
  de15: ["nut-free"],             // Strawberry Cheesecake Brownie – cream cheese
  de16: ["nut-free"],             // Biscoff Brownie – butter, eggs
};

export default dietaryTagsMap;

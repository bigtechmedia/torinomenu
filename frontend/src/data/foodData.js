export const foodItems = [
  // ═══════════ SALADS - The Garden Edit ═══════════
  {
    id: "sal1", name: "Grape Ceviche", description: "Green Grapes, Chopped Red Onion, Cucumber, Lemon Juice, Orange Juice", price: 479,
    category: "salads", categoryLabel: "Salads", categorySectionTitle: "The Garden Edit",
    ingredients: ["Green grapes", "Red onion", "English cucumber", "Fresh lemon juice", "Orange juice", "Fresh cilantro", "Sea salt", "Chilli flakes"],
    calories: 180,
    healthAdvantages: "Grapes contain resveratrol, a powerful antioxidant linked to heart health and longevity. Citrus juices provide Vitamin C for collagen production. Low calorie, hydrating, and rich in polyphenols."
  },
  {
    id: "sal2", name: "Mediterranean Chickpea Feta Salad", description: "Boiled Chickpeas, cucumber, cherry tomato, feta, paneer cubes, olives, lemon juice, olive oil, oregano", price: 529,
    category: "salads", categoryLabel: "Salads", categorySectionTitle: "The Garden Edit",
    ingredients: ["Boiled chickpeas", "Cucumber", "Cherry tomatoes", "Feta cheese", "Paneer cubes", "Kalamata olives", "Extra virgin olive oil", "Lemon juice", "Dried oregano", "Sea salt", "Black pepper"],
    calories: 420,
    healthAdvantages: "Chickpeas provide plant-based protein and fiber for sustained satiety. Olive oil's oleic acid reduces inflammation. Feta provides calcium and probiotics. A complete Mediterranean diet plate linked to longer lifespan."
  },
  {
    id: "sal3", name: "Quinoa Paneer Power Salad", description: "Cooked Quinoa, Sautéed Paneer Cubes, bell peppers, corn & mint lemon dressing", price: 499,
    category: "salads", categoryLabel: "Salads", categorySectionTitle: "The Garden Edit",
    ingredients: ["Cooked quinoa", "Sautéed paneer cubes", "Bell peppers (red, yellow)", "Sweet corn", "Fresh mint", "Lemon dressing", "Roasted mixed seeds", "Olive oil"],
    calories: 440,
    healthAdvantages: "Quinoa is a complete protein with all 9 essential amino acids. Paneer provides calcium and protein. Bell peppers are among the richest Vitamin C sources. Roasted seeds add zinc and magnesium."
  },
  {
    id: "sal4", name: "Thai Style Peanut Tofu Salad with Raw Mango", description: "Pan Grilled tofu, shredded cabbage, carrot, roasted peanut, peanut butter, lime & soy dressing", price: 489,
    category: "salads", categoryLabel: "Salads", categorySectionTitle: "The Garden Edit",
    ingredients: ["Pan-grilled firm tofu", "Shredded cabbage", "Julienned carrots", "Roasted peanuts", "Raw mango", "Peanut butter", "Lime juice", "Soy sauce", "Sesame oil", "Chilli"],
    calories: 380,
    healthAdvantages: "Tofu provides plant-based protein and isoflavones supporting hormonal balance. Peanuts offer heart-healthy fats and niacin. Raw mango is rich in Vitamin C and aids digestion. A well-balanced vegan protein source."
  },
  {
    id: "sal5", name: "Quinoa Halloumi Style Salad", description: "Pan-seared halloumi slices, zaatar spice, cherry tomatoes, olives, lemon olive oil dressing", price: 529,
    category: "salads", categoryLabel: "Salads", categorySectionTitle: "The Garden Edit",
    ingredients: ["Pan-seared halloumi", "Cooked quinoa", "Za'atar spice blend", "Cherry tomatoes", "Mixed olives", "Lemon juice", "Extra virgin olive oil", "Fresh herbs"],
    calories: 460,
    healthAdvantages: "Halloumi is high in protein and calcium. Za'atar contains thyme which has thymol, a natural antimicrobial. Quinoa provides complete plant protein. Olives supply beneficial monounsaturated fats."
  },
  {
    id: "sal6", name: "Fig, Walnut & Ricotta Salad", description: "Fresh figs, crumbled ricotta, rocket leaves, walnuts & balsamic glaze", price: 529,
    category: "salads", categoryLabel: "Salads", categorySectionTitle: "The Garden Edit",
    ingredients: ["Fresh ripe figs", "Crumbled ricotta", "Rocket leaves (arugula)", "Walnuts", "Balsamic glaze", "Extra virgin olive oil", "Honey", "Sea salt"],
    calories: 390,
    healthAdvantages: "Walnuts are the richest nut source of ALA omega-3 fatty acids for brain health. Figs provide fiber, potassium, and calcium. Arugula contains glucosinolates that support liver detoxification."
  },
  {
    id: "sal7", name: "Avocado Rose & Quinoa Jewel Salad", description: "Cooked Quinoa, Avocado Rose Slices, Pomegranate pearls, mix microgreens & Lime Vinaigrette", price: 529,
    category: "salads", categoryLabel: "Salads", categorySectionTitle: "The Garden Edit",
    ingredients: ["Cooked quinoa", "Fresh avocado (rose-sliced)", "Pomegranate pearls", "Mixed microgreens", "Lime vinaigrette", "Pumpkin seeds", "Extra virgin olive oil"],
    calories: 410,
    healthAdvantages: "Avocado provides 20+ vitamins including folate and Vitamin K. Pomegranate's punicalagins are powerful antioxidants. Microgreens contain up to 40x more nutrients than mature greens. A nutrient-dense superfood bowl."
  },

  // ═══════════ BREADS - The Bread Chapter ═══════════
  {
    id: "br1", name: "Sourdough – Cherry Tomato, Mozzarella & Arugula", description: "Toasted sourdough, fresh mozzarella, cherry tomato, peppery arugula", price: 519,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Artisan sourdough bread", "Fresh mozzarella", "Cherry tomatoes", "Arugula", "Extra virgin olive oil", "Balsamic reduction", "Sea salt", "Cracked pepper"],
    calories: 420,
    healthAdvantages: "Sourdough fermentation breaks down gluten and phytic acid, improving mineral absorption. Tomatoes provide lycopene for heart protection. Mozzarella adds calcium and protein. Easier to digest than regular bread."
  },
  {
    id: "br2", name: "Sourdough – Blueberries & Brie Cheese", description: "Sourdough, brie, blueberry compote, honey", price: 539,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Artisan sourdough", "Brie cheese", "Blueberry compote", "Raw honey", "Fresh thyme", "Walnuts"],
    calories: 450,
    healthAdvantages: "Blueberries are one of the highest antioxidant fruits, protecting brain health and memory. Brie contains beneficial bacteria for gut health. Honey provides natural antibacterial properties."
  },
  {
    id: "br3", name: "Focaccia - Avocado Dill Cream Cheese", description: "Avocado, lettuce, pepper & olives, with dill cream cheese", price: 539,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Fresh baked focaccia", "Fresh avocado", "Dill-infused cream cheese", "Lettuce", "Black pepper", "Green olives", "Olive oil"],
    calories: 480,
    healthAdvantages: "Avocado healthy fats improve absorption of fat-soluble vitamins (A, D, E, K). Dill contains flavonoids and monoterpenes with antioxidant properties. Olives provide heart-healthy oleic acid."
  },
  {
    id: "br4", name: "Focaccia – Quinoa Avocado Patty", description: "Quinoa patty, cucumbers, mashed avocado, grilled peppers & microgreens", price: 539,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Fresh baked focaccia", "Quinoa-vegetable patty", "Mashed avocado", "Cucumber slices", "Grilled peppers", "Microgreens", "Lime dressing"],
    calories: 490,
    healthAdvantages: "Quinoa patty provides complete plant protein with all essential amino acids. Avocado offers potassium exceeding bananas. Microgreens are concentrated nutrient sources. A balanced plant-forward meal."
  },
  {
    id: "br5", name: "Focaccia - Beet Hummus Garden", description: "Chopped tomatoes, shredded beetroot, cabbage, cucumber, capsicum & hummus", price: 539,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Fresh baked focaccia", "Beetroot hummus", "Chopped tomatoes", "Shredded beetroot", "Cabbage", "Cucumber", "Capsicum", "Tahini"],
    calories: 430,
    healthAdvantages: "Beetroot hummus combines chickpea protein with beetroot nitrates that lower blood pressure. Tahini provides calcium and iron. Variety of raw vegetables ensures broad spectrum of vitamins and fiber."
  },
  {
    id: "br6", name: "Ciabatta - Pesto Burrata & Grilled Cottage Cheese", description: "Pesto, grilled cottage cheese, burrata, grilled cherry tomatoes & balsamic reduction", price: 559,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Ciabatta bread", "Basil pesto", "Fresh burrata", "Grilled cottage cheese", "Grilled cherry tomatoes", "Balsamic reduction", "Pine nuts"],
    calories: 520,
    healthAdvantages: "Basil pesto provides anti-inflammatory eugenol and Vitamin K. Burrata is rich in calcium and protein. Pine nuts contain pinolenic acid that suppresses appetite. Grilled tomatoes have enhanced lycopene bioavailability."
  },
  {
    id: "br7", name: "Brioche Toast – Truffle Mushroom", description: "Sautéed mushroom, garlic butter, truffle oil, parmesan", price: 559,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Brioche toast", "Mixed sautéed mushrooms", "Garlic butter", "Truffle oil", "Aged parmesan", "Fresh thyme", "Sea salt"],
    calories: 470,
    healthAdvantages: "Mushrooms are one of the few food sources of Vitamin D and contain beta-glucans that boost immune function. Garlic provides allicin with antimicrobial and cardiovascular benefits. Truffle oil adds depth without excess calories."
  },
  {
    id: "br8", name: "Brioche Sandwich – Paneer & Pesto", description: "Grilled paneer, basil pesto, roasted tomatoes, mozzarella", price: 559,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Brioche bun", "Grilled paneer", "Fresh basil pesto", "Roasted tomatoes", "Mozzarella", "Mixed greens", "Olive oil"],
    calories: 530,
    healthAdvantages: "Paneer provides high-quality protein and calcium for bone health. Basil contains essential oils with anti-inflammatory properties. Roasting tomatoes increases lycopene availability by 5x."
  },
  {
    id: "br9", name: "Multigrain – Pesto Veg Sandwich", description: "Basil pesto, grilled vegetables & cheese on multigrain", price: 529,
    category: "breads", categoryLabel: "Breads", categorySectionTitle: "The Bread Chapter",
    ingredients: ["Multigrain bread", "Basil pesto", "Grilled zucchini", "Grilled bell peppers", "Grilled eggplant", "Cheese", "Mixed greens"],
    calories: 440,
    healthAdvantages: "Multigrain bread provides complex carbohydrates and fiber for sustained energy. Grilled vegetables retain most nutrients while developing deeper flavor. Rich in B vitamins and dietary fiber."
  },

  // ═══════════ CONTINENTAL CUISINES ═══════════
  {
    id: "ct1", name: "Brioche Bruschetta", description: "Burrata, roasted grapes & cherry tomatoes & balsamic glaze", price: 529,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Toasted brioche", "Fresh burrata", "Roasted red grapes", "Cherry tomatoes", "Balsamic glaze", "Basil", "EVOO", "Flaky sea salt"],
    calories: 410,
    healthAdvantages: "Burrata provides whey protein and calcium. Roasted grapes concentrate resveratrol antioxidants. Balsamic vinegar contains polyphenols that aid digestion. A light yet nutrient-rich appetizer."
  },
  {
    id: "ct2", name: "Chilli Cheese Burst Garlic Bread", description: "House garlic bread loaded with cheese & chilli", price: 419,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Artisan bread", "Garlic butter", "Mozzarella cheese", "Cheddar cheese", "Green chillies", "Red chilli flakes", "Italian herbs"],
    calories: 480,
    healthAdvantages: "Capsaicin from chillies boosts metabolism and has pain-relieving properties. Garlic provides allicin for cardiovascular health. Cheese adds calcium and protein."
  },
  {
    id: "ct3", name: "Roasted Cherry Tomatoes with Creamy Bean Dip", description: "Herb-roasted tomatoes, cream cheese-feta-bean dip, crunchy loafs", price: 459,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Cherry tomatoes", "Mixed herbs", "Cream cheese", "Feta cheese", "White beans", "Garlic", "Olive oil", "Crunchy bread loafs"],
    calories: 380,
    healthAdvantages: "White beans are excellent source of plant protein and iron. Roasted tomatoes have 3x more lycopene than raw. Feta provides probiotics from fermentation. Rich in fiber for digestive health."
  },
  {
    id: "ct4", name: "Roasted Beetroot Wedges with Goat Cheese & Rocket Pesto", description: "Balsamic beetroot wedges, rocket pesto (arugula, walnuts, garlic, goat cheese, EVOO)", price: 559,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Roasted beetroot wedges", "Balsamic vinegar", "Goat cheese", "Arugula", "Walnuts", "Garlic", "Extra virgin olive oil", "Lemon zest"],
    calories: 350,
    healthAdvantages: "Beetroot nitrates improve athletic performance and lower blood pressure. Goat cheese is easier to digest than cow's milk cheese. Walnuts provide omega-3 ALA for brain health. Arugula supports liver detox."
  },
  {
    id: "ct5", name: "British Jacket Potato", description: "Wafer potatoes, butter, cheese, baked bean, quinoa patty, sautéed mushroom & cherry tomatoes", price: 499,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Baked potato", "Butter", "Cheddar cheese", "Baked beans", "Quinoa patty", "Sautéed mushrooms", "Cherry tomatoes", "Sour cream"],
    calories: 520,
    healthAdvantages: "Potatoes are rich in potassium and Vitamin C. Baked beans provide plant protein and fiber. Mushrooms add Vitamin D and selenium. A hearty, balanced meal with complex carbohydrates."
  },
  {
    id: "ct6", name: "Creamy Potato Bowl", description: "Potatoes in veg broth, spring onion, arugula, beans, sun-dried tomato, yogurt, tahini & chilli oil", price: 419,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Baby potatoes", "Vegetable broth", "Spring onion", "Arugula", "White beans", "Sun-dried tomatoes", "Greek yogurt", "Tahini", "Chilli oil"],
    calories: 390,
    healthAdvantages: "Tahini provides calcium, iron, and magnesium. Sun-dried tomatoes are concentrated sources of lycopene. Yogurt adds probiotics for gut microbiome. A warming, anti-inflammatory comfort bowl."
  },
  {
    id: "ct7", name: "Black Bean Burger", description: "Black bean patty, caramelised onion, pickles, lettuce, tomato in a brioche bun", price: 429,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Black bean patty", "Caramelised onions", "Dill pickles", "Lettuce", "Tomato", "Brioche bun", "House sauce", "Red onion rings"],
    calories: 450,
    healthAdvantages: "Black beans are rich in anthocyanins, fiber, and plant protein. Caramelised onions contain quercetin with anti-inflammatory effects. A satisfying plant-based protein alternative with complete amino acids."
  },
  {
    id: "ct8", name: "Stuffed Eggplant Parmigiana", description: "Cherry tomato, garlic, herbs, cheese-stuffed eggplant with crispy loafs", price: 529,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Eggplant", "Cherry tomatoes", "Garlic", "Italian herbs", "Mozzarella", "Parmesan", "Basil", "Crispy bread loafs", "Olive oil"],
    calories: 420,
    healthAdvantages: "Eggplant contains nasunin, a potent antioxidant protecting brain cell membranes. Low in calories but high in fiber. Garlic and tomatoes provide cardiovascular protection. Cheese adds calcium and protein."
  },
  {
    id: "ct9", name: "Churros Fries (Savoury)", description: "Crispy churros fries with savoury seasoning & dipping sauce", price: 419,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Churros dough", "Savoury herb seasoning", "Smoked paprika", "Garlic powder", "House dipping sauce", "Sea salt"],
    calories: 380,
    healthAdvantages: "Savoury preparation reduces sugar content. Smoked paprika is rich in Vitamin A and capsaicin. A unique sharing appetizer best enjoyed in moderation as an occasional treat."
  },
  {
    id: "ct10", name: "Crunch Wrap Supreme", description: "Lentil-walnut filling, sriracha mayo, tomato, cheese, lettuce, caramelised onion, chips in pan-seared tortilla", price: 549,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Flour tortilla", "Lentil-walnut filling", "Sriracha mayo", "Tomato", "Cheddar cheese", "Lettuce", "Caramelised onion", "Tortilla chips"],
    calories: 540,
    healthAdvantages: "Lentils provide iron, folate, and plant protein. Walnuts add omega-3 fatty acids for brain function. A high-fiber, plant-based protein meal. Lentils are among the best foods for gut bacteria diversity."
  },
  {
    id: "ct11", name: "Sourdough Smash Burger", description: "Smashed patty on toasted sourdough bun, house sauce & pickles", price: 619,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Vegetable smash patty", "Toasted sourdough bun", "House special sauce", "Dill pickles", "Lettuce", "Tomato", "Melted cheese", "Crispy onions"],
    calories: 560,
    healthAdvantages: "Sourdough bun is easier to digest due to fermentation. Vegetable patty provides fiber and plant compounds. Pickles are a probiotic food supporting gut health. A satisfying meal with improved digestibility."
  },
  {
    id: "ct12", name: "Honey Mango Halloumi Tacos", description: "Sweet mango and salty grilled halloumi in soft tacos", price: 599,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Soft corn tortillas", "Grilled halloumi", "Fresh mango salsa", "Honey drizzle", "Red cabbage slaw", "Lime crema", "Cilantro", "Pickled jalapeños"],
    calories: 480,
    healthAdvantages: "Halloumi provides high protein and calcium. Mango is rich in Vitamin A and digestive enzymes. Corn tortillas are naturally gluten-friendly. Red cabbage provides anthocyanins and Vitamin C."
  },
  {
    id: "ct13", name: "Crispy Spiral Rice Paper Dumpling", description: "Carrot, mushroom, cabbage, paneer, soy, ginger in crispy spiral wrap with sweet chilli sauce", price: 419,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Rice paper wrapper", "Carrot", "Mushrooms", "Cabbage", "Paneer", "Soy sauce", "Fresh ginger", "Sweet chilli sauce", "Sesame oil"],
    calories: 340,
    healthAdvantages: "Rice paper is naturally gluten-free and low calorie. Ginger aids digestion and reduces nausea. Cabbage contains sulforaphane for cancer protection. A lighter alternative to traditional deep-fried dumplings."
  },
  {
    id: "ct14", name: "Chimichurri Smashed Potatoes", description: "Baked smashed potatoes, herb chimichurri, chickpea mayo sauce", price: 419,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Baby potatoes", "Fresh chimichurri (parsley, oregano, garlic, olive oil, vinegar)", "Chickpea mayo", "Red chilli flakes", "Sea salt"],
    calories: 360,
    healthAdvantages: "Chimichurri herbs parsley and oregano are rich in Vitamin K and antioxidants. Chickpea mayo is a plant-based alternative rich in protein. Potatoes provide resistant starch when cooled, feeding beneficial gut bacteria."
  },
  {
    id: "ct15", name: "Crispy Veg, Soya Chunks & Paneer Schnitzel", description: "Cheese basil pesto loaded schnitzel", price: 519,
    category: "continental", categoryLabel: "Continental Cuisines", categorySectionTitle: "Continental Canvas",
    ingredients: ["Mixed vegetables", "Soya chunks", "Paneer", "Basil pesto", "Cheese", "Breadcrumbs", "Italian herbs", "Lemon", "House dipping sauce"],
    calories: 510,
    healthAdvantages: "Soya chunks provide plant protein comparable to meat. Paneer adds calcium and complete protein. Basil pesto offers anti-inflammatory benefits. A protein-rich vegetarian main course."
  },

  // ═══════════ PASTA - Pasta Station ═══════════
  {
    id: "pa1", name: "D.I.Y Pasta – Build Your Own", description: "Choose: Penne / Spaghetti / Orzo / Rigatoni / Angel Hair + any sauce", price: 549,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Choice of pasta (Penne/Spaghetti/Orzo/Rigatoni/Angel Hair)", "Selected sauce", "Parmesan", "Fresh herbs", "Olive oil"],
    calories: 480,
    healthAdvantages: "Customizable to dietary preferences. Whole wheat pasta options provide fiber and B vitamins. Allows portion control and ingredient selection for health-conscious diners."
  },
  {
    id: "pa2", name: "Arrabiata", description: "Classic spicy tomato & garlic", price: 509,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Penne pasta", "San Marzano tomatoes", "Fresh garlic", "Red chilli flakes", "Fresh basil", "Extra virgin olive oil", "Parmesan"],
    calories: 450,
    healthAdvantages: "Tomato sauce is rich in lycopene, especially when cooked with olive oil for better absorption. Garlic provides allicin for immune support. Chilli capsaicin boosts metabolism. A lower-fat pasta option."
  },
  {
    id: "pa3", name: "Alfredo", description: "Rich butter cream parmesan sauce", price: 509,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Fettuccine pasta", "Butter", "Heavy cream", "Aged parmesan", "Black pepper", "Nutmeg", "Garlic"],
    calories: 580,
    healthAdvantages: "Parmesan is rich in calcium, phosphorus, and easily digestible protein. Butter provides Vitamin A and K2. A comforting, energy-dense meal that supplies essential fats and minerals."
  },
  {
    id: "pa4", name: "Mama Rose", description: "Creamy tomato rosé sauce with herbs", price: 509,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Penne pasta", "Tomato sauce", "Cream", "Fresh basil", "Garlic", "Onion", "Parmesan", "Olive oil"],
    calories: 520,
    healthAdvantages: "Combines lycopene benefits of tomato with calcium from cream. Basil contains eugenol, a natural anti-inflammatory. A balanced sauce with both antioxidant and protein benefits."
  },
  {
    id: "pa5", name: "Classic Pesto", description: "Basil pesto with pine nuts & parmesan", price: 509,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Spaghetti", "Fresh basil leaves", "Pine nuts", "Aged parmesan", "Garlic", "Extra virgin olive oil", "Sea salt"],
    calories: 530,
    healthAdvantages: "Basil is rich in Vitamin K and essential oils with antibacterial properties. Pine nuts provide manganese and heart-healthy pinolenic acid. Olive oil's polyphenols support cardiovascular health."
  },
  {
    id: "pa6", name: "Truffle Mushroom Cream Sauce", description: "Wild mushroom, truffle cream, parmesan", price: 549,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Pappardelle pasta", "Wild mushroom medley", "Truffle cream", "Parmesan", "Fresh thyme", "Garlic", "Butter", "White wine reduction"],
    calories: 560,
    healthAdvantages: "Mushrooms provide Vitamin D, selenium, and immune-boosting beta-glucans. Truffle adds complex flavor without excessive calories. Thyme has antimicrobial thymol. A umami-rich, satisfying dish."
  },
  {
    id: "pa7", name: "Basil Pesto & Pistachio", description: "Bright basil pesto enriched with crushed pistachio", price: 569,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Spaghetti", "Fresh basil", "Crushed pistachios", "Parmesan", "Garlic", "Olive oil", "Lemon zest"],
    calories: 550,
    healthAdvantages: "Pistachios are rich in lutein and zeaxanthin for eye health. They contain more protein than most nuts. Basil provides Vitamin K and manganese. Lemon zest adds limonene with anti-cancer properties."
  },
  {
    id: "pa8", name: "Roasted Garlic Thyme Butter Sauce", description: "Slow-roasted garlic confit, thyme, brown butter", price: 549,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Angel hair pasta", "Slow-roasted garlic confit", "Fresh thyme", "Brown butter", "Parmesan", "Lemon juice", "Black pepper"],
    calories: 500,
    healthAdvantages: "Roasted garlic is gentler on digestion while retaining allicin's cardiovascular benefits. Brown butter adds nutty depth with fat-soluble vitamins. Thyme supports respiratory health."
  },
  {
    id: "pa9", name: "Sundried Tomato & Olive Tapenade", description: "Intense tomato depth, olive tapenade, capers", price: 549,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Rigatoni pasta", "Sun-dried tomatoes", "Olive tapenade", "Capers", "Garlic", "Fresh basil", "Olive oil", "Parmesan"],
    calories: 490,
    healthAdvantages: "Sun-dried tomatoes are concentrated sources of lycopene, iron, and Vitamin C. Olives provide healthy fats and Vitamin E. Capers are surprisingly rich in quercetin, a powerful antioxidant."
  },
  {
    id: "pa10", name: "Sicily – Dried Cherry Tomato & Ricotta Pasta", description: "Spaghetti, roasted cherry tomatoes, basil, parmesan, ricotta, olive oil", price: 599,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Spaghetti", "Oven-dried cherry tomatoes", "Fresh ricotta", "Basil", "Parmesan", "Extra virgin olive oil", "Garlic", "Pine nuts"],
    calories: 520,
    healthAdvantages: "Ricotta is a whey cheese rich in easily absorbed protein and calcium. Slow-dried tomatoes have concentrated antioxidants. Pine nuts add zinc for immune function. A classic Sicilian nutritional profile."
  },
  {
    id: "pa11", name: "Spaghetti Cacio E Pepe", description: "Roman classic – black pepper, parmesan, pasta water, olive oil", price: 549,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Spaghetti", "Pecorino Romano", "Parmesan", "Freshly cracked black pepper", "Pasta water (starch)", "Olive oil"],
    calories: 480,
    healthAdvantages: "Black pepper's piperine enhances nutrient absorption by up to 2000%. Pecorino Romano provides calcium and healthy fats from sheep's milk. A minimalist dish with maximal flavor and nutrition."
  },
  {
    id: "pa12", name: "Spinach & Ricotta Cheese Ravioli", description: "Delicate ravioli in silky cream sauce", price: 549,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Fresh egg pasta", "Spinach filling", "Ricotta cheese", "Cream sauce", "Parmesan", "Nutmeg", "Butter", "Sage"],
    calories: 520,
    healthAdvantages: "Spinach is rich in iron, Vitamin K, and folate. Ricotta provides whey protein for muscle recovery. Sage contains rosmarinic acid for brain health. A nutrient-dense filled pasta."
  },
  {
    id: "pa13", name: "Rose Petal Ravioli", description: "Spinach ricotta, chestnut, kale pesto, edible flower garnish", price: 569,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Fresh pasta (rose-tinted)", "Spinach-ricotta filling", "Chestnuts", "Kale pesto", "Edible flowers", "Parmesan", "Butter"],
    calories: 510,
    healthAdvantages: "Kale pesto provides sulforaphane for cellular protection. Chestnuts are lower in fat than other nuts and provide Vitamin C. Edible flowers contain anthocyanins. A visually stunning and nutritious dish."
  },
  {
    id: "pa14", name: "Chili Oil Garlic Butter Spaghetti", description: "Garlic confit, chilli oil, honey, soy, parmesan & parsley", price: 549,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Spaghetti", "Garlic confit", "Chilli oil", "Raw honey", "Soy sauce", "Parmesan", "Fresh parsley", "Sesame seeds"],
    calories: 490,
    healthAdvantages: "Chilli oil capsaicin boosts metabolism and has thermogenic effects. Garlic confit retains cardiovascular benefits. Parsley is rich in Vitamin C and apigenin for detoxification. Honey adds antibacterial benefits."
  },
  {
    id: "pa15", name: "Crispy Gnocchi", description: "Fried gnocchi, avocado mayo, sriracha, parsley & lemon", price: 589,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Potato gnocchi", "Avocado mayo", "Sriracha sauce", "Fresh parsley", "Lemon juice", "Garlic", "Olive oil"],
    calories: 480,
    healthAdvantages: "Potato gnocchi provides potassium and Vitamin B6. Avocado mayo offers healthy fats without cholesterol. Sriracha capsaicin boosts metabolism. A lighter alternative with plant-based fats."
  },
  {
    id: "pa16", name: "Mushroom & Chestnut Gnocchi", description: "Sautéed mushroom, garlic, chestnut, cheese sauce, parmesan shavings", price: 599,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Potato gnocchi", "Mixed sautéed mushrooms", "Roasted chestnuts", "Garlic", "Cheese sauce", "Parmesan shavings", "Thyme", "Truffle oil"],
    calories: 550,
    healthAdvantages: "Mushrooms are one of few natural Vitamin D sources. Chestnuts provide Vitamin C and manganese. Parmesan contains easily digestible casein protein. A warming, immune-supportive dish."
  },
  {
    id: "pa17", name: "Baked Cannelloni – Spinach Cheese", description: "Oven-baked pasta tubes stuffed with spinach & ricotta", price: 599,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Cannelloni tubes", "Spinach", "Ricotta cheese", "Mozzarella", "Tomato sauce", "Parmesan", "Nutmeg", "Garlic"],
    calories: 530,
    healthAdvantages: "Spinach provides iron enhanced by ricotta's Vitamin C content. Baked cheese develops beneficial Maillard compounds. Tomato sauce adds lycopene. A protein and calcium rich comfort dish."
  },
  {
    id: "pa18", name: "Baked Cannelloni – Buffalo Mozzarella", description: "Oven-baked, buffalo mozzarella filled, tomato baked", price: 599,
    category: "pasta", categoryLabel: "Pasta", categorySectionTitle: "Pasta Diaries",
    ingredients: ["Cannelloni tubes", "Buffalo mozzarella", "San Marzano tomato sauce", "Fresh basil", "Parmesan", "Olive oil", "Garlic"],
    calories: 540,
    healthAdvantages: "Buffalo mozzarella contains more protein and calcium than regular mozzarella. San Marzano tomatoes are richer in lycopene. Basil's essential oils have natural antibacterial properties."
  },

  // ═══════════ WOOD FIRE PIZZA - The Fine Circle ═══════════
  {
    id: "pz1", name: "Pizza Pomodoro", description: "Special pizza sauce, San Marzano tomatoes, fresh basil, garlic, mozzarella, EVOO", price: 699,
    category: "pizza", categoryLabel: "Wood Fire Pizza", categorySectionTitle: "The Fine Circle",
    ingredients: ["Wood-fired pizza dough", "San Marzano tomato sauce", "Fresh mozzarella", "Fresh basil", "Garlic", "Extra virgin olive oil", "Sea salt"],
    calories: 750,
    healthAdvantages: "Wood-fired cooking at high temperatures creates a lighter crust with less oil absorption. San Marzano tomatoes are DOP-certified with higher natural sugar and lycopene. Fresh basil provides Vitamin K."
  },
  {
    id: "pz2", name: "Pizza Quattro Formaggi", description: "Gorgonzola, aged cheddar/feta/provolone, fresh mozzarella, parmesan, EVOO", price: 729,
    category: "pizza", categoryLabel: "Wood Fire Pizza", categorySectionTitle: "The Fine Circle",
    ingredients: ["Wood-fired pizza dough", "Gorgonzola", "Aged cheddar", "Fresh mozzarella", "Parmesan", "Extra virgin olive oil", "Honey drizzle", "Walnuts"],
    calories: 850,
    healthAdvantages: "Aged cheeses like parmesan and gorgonzola contain beneficial bacteria and are lactose-reduced. Rich in calcium, phosphorus, and Vitamin K2 for bone health. Blue cheese provides unique probiotics."
  },
  {
    id: "pz3", name: "Pizza Bianco", description: "Green & kalamata olives, sun-dried tomatoes, roasted red peppers, feta, EVOO", price: 729,
    category: "pizza", categoryLabel: "Wood Fire Pizza", categorySectionTitle: "The Fine Circle",
    ingredients: ["Wood-fired pizza dough", "Green olives", "Kalamata olives", "Sun-dried tomatoes", "Roasted red peppers", "Feta cheese", "Extra virgin olive oil", "Oregano"],
    calories: 780,
    healthAdvantages: "Olives provide oleic acid and polyphenols for heart health. Sun-dried tomatoes concentrate iron and lycopene. Roasted peppers are rich in Vitamin C. Feta adds calcium and probiotics."
  },

  // ═══════════ RICE BOWLS - Global Bowls ═══════════
  {
    id: "rb1", name: "Greek Falafel Rice Bowl", description: "Za'atar chickpeas, marinated cottage cheese, charred veg, hummus, crispy potatoes over aromatic rice", price: 599,
    category: "rice-bowls", categoryLabel: "Rice Bowls", categorySectionTitle: "Global Bowls",
    ingredients: ["Aromatic basmati rice", "Crispy falafel", "Za'atar spiced chickpeas", "Marinated cottage cheese", "Charred vegetables", "Hummus", "Crispy potatoes", "Pickled onions", "Tahini sauce"],
    calories: 580,
    healthAdvantages: "Chickpeas and falafel provide plant protein and fiber. Za'atar herbs have antioxidant thyme and sumac. Hummus adds iron and B vitamins. A balanced Mediterranean-inspired macro meal."
  },
  {
    id: "rb2", name: "South American Chipotle Bowl", description: "Refried beans, rice, guacamole, tex-mex veggies, sour cream, salsa, corn & nacho chips", price: 599,
    category: "rice-bowls", categoryLabel: "Rice Bowls", categorySectionTitle: "Global Bowls",
    ingredients: ["Mexican rice", "Refried pinto beans", "Guacamole", "Tex-Mex vegetables", "Sour cream", "Fresh salsa", "Sweet corn", "Nacho chips", "Chipotle sauce", "Cilantro", "Lime"],
    calories: 620,
    healthAdvantages: "Beans and rice together form a complete protein with all essential amino acids. Avocado in guacamole provides heart-healthy fats. Chipotle peppers boost metabolism. Rich in fiber for digestive health."
  },
  {
    id: "rb3", name: "Oriental Bowl", description: "Massaman curry, noodles, edamame, lotus roots & chives", price: 299,
    category: "rice-bowls", categoryLabel: "Rice Bowls", categorySectionTitle: "Global Bowls",
    ingredients: ["Rice noodles", "Massaman curry sauce", "Edamame", "Lotus root", "Fresh chives", "Coconut milk", "Peanuts", "Thai basil", "Lime leaves"],
    calories: 420,
    healthAdvantages: "Edamame provides complete plant protein with isoflavones. Lotus root is rich in Vitamin C and fiber. Coconut milk contains lauric acid with antimicrobial properties. A light yet nourishing bowl."
  },
  {
    id: "rb4", name: "California Sushi Bowl", description: "Sesame soy rice, gochujang cottage cheese, cucumber mayo, sliced avocado, chilli oil & sesame", price: 629,
    category: "rice-bowls", categoryLabel: "Rice Bowls", categorySectionTitle: "Global Bowls",
    ingredients: ["Seasoned sushi rice", "Gochujang-marinated cottage cheese", "Sliced avocado", "Cucumber", "Japanese mayo", "Chilli oil", "Toasted sesame seeds", "Nori strips", "Pickled ginger"],
    calories: 550,
    healthAdvantages: "Avocado provides potassium and healthy fats. Sesame seeds are rich in calcium and lignans. Nori seaweed adds iodine for thyroid health. Gochujang fermented paste provides probiotics."
  },

  // ═══════════ CEVICHE - East Meets West ═══════════
  {
    id: "ce1", name: "Ceviche – Mushroom", description: "Assorted mushrooms, avocado cream, citrus dashi, grana padano, dill, leche de tigre", price: 629,
    category: "ceviche", categoryLabel: "Ceviche", categorySectionTitle: "East Meets West",
    ingredients: ["Assorted mushrooms (shiitake, enoki, oyster)", "Avocado cream", "Citrus dashi broth", "Grana Padano", "Fresh dill", "Leche de tigre (citrus marinade)", "Microgreens"],
    calories: 280,
    healthAdvantages: "Mushroom variety provides diverse beta-glucans for immune support. Citrus leche de tigre is rich in Vitamin C. Dill supports digestion. A low-calorie, umami-rich dish packed with antioxidants."
  },
  {
    id: "ce2", name: "Ceviche – Corn & Avocado", description: "Avocado, smoked chipotle, green apple, crisp potato", price: 609,
    category: "ceviche", categoryLabel: "Ceviche", categorySectionTitle: "East Meets West",
    ingredients: ["Fresh avocado", "Sweet corn", "Smoked chipotle", "Green apple", "Crispy potato", "Lime juice", "Red onion", "Cilantro", "Cherry tomatoes"],
    calories: 320,
    healthAdvantages: "Avocado provides 15g of heart-healthy fiber per fruit. Corn offers lutein and zeaxanthin for eye health. Green apple pectin supports gut microbiome. Chipotle capsaicin has thermogenic benefits."
  },
  {
    id: "ce3", name: "Ceviche – Criollo", description: "Traditional Peruvian-style ceviche, vegetarian adapt", price: 609,
    category: "ceviche", categoryLabel: "Ceviche", categorySectionTitle: "East Meets West",
    ingredients: ["Hearts of palm", "Red onion", "Fresh lime juice", "Aji amarillo pepper", "Cilantro", "Sweet potato", "Cancha corn", "Leche de tigre"],
    calories: 260,
    healthAdvantages: "Hearts of palm are low-calorie and rich in potassium and Vitamin C. Sweet potato provides beta-carotene and fiber. Aji amarillo has capsaicin for metabolism. Traditional Peruvian superfood ingredients."
  },

  // ═══════════ SUSHI - The Roll Call ═══════════
  {
    id: "su1", name: "Machu Roll", description: "Creamy mushroom, pickled carrot, cucumber, red pepper, huancaína sauce", price: 579,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Sushi rice", "Nori seaweed", "Creamy mushroom filling", "Pickled carrot", "Cucumber", "Red bell pepper", "Huancaína sauce", "Sesame seeds"],
    calories: 320,
    healthAdvantages: "Nori seaweed is rich in iodine, Vitamin B12, and iron. Pickled vegetables provide probiotics. Mushrooms offer Vitamin D and selenium. A nutrient-dense roll with minimal calories."
  },
  {
    id: "su2", name: "Temoura Garden", description: "Crispy vegetable, red bell pepper sauce, spicy mayo, dehydrated spinach", price: 579,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Sushi rice", "Nori", "Tempura vegetables (sweet potato, broccoli)", "Red bell pepper sauce", "Spicy mayo", "Dehydrated spinach", "Panko crumbs"],
    calories: 370,
    healthAdvantages: "Tempura vegetables retain nutrients under crispy coating. Sweet potato adds beta-carotene and fiber. Bell pepper sauce provides Vitamin C. Spinach adds iron and folate."
  },
  {
    id: "su3", name: "Shiro Maki", description: "Avocado cream cheese, Inari, jalapeño sauce, purple potato shreds", price: 609,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Sushi rice", "Nori", "Avocado", "Cream cheese", "Inari (sweet tofu)", "Jalapeño sauce", "Purple potato shreds", "Tobiko"],
    calories: 380,
    healthAdvantages: "Purple potatoes contain 4x more antioxidants than white potatoes. Avocado adds heart-healthy monounsaturated fats. Inari tofu provides plant protein and isoflavones. A colorful, antioxidant-rich roll."
  },
  {
    id: "su4", name: "Spicy Tanuki Roll", description: "Cucumber, bell pepper, avocado, spicy tanuki, spicy mayo", price: 609,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Sushi rice", "Nori", "Cucumber", "Bell pepper", "Avocado", "Spicy tanuki (tempura crumbs)", "Spicy mayo", "Sriracha"],
    calories: 360,
    healthAdvantages: "Cucumber provides silica for skin and joint health. Avocado offers 20 vitamins. Bell pepper is one of the richest Vitamin C foods. Spice from sriracha boosts metabolism."
  },
  {
    id: "su5", name: "Quinoa Crisp", description: "Quinoa crispy rice, avocado tartare, balsamic caviar", price: 599,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Crispy quinoa-rice base", "Avocado tartare", "Balsamic caviar", "Microgreens", "Sesame oil", "Soy reduction", "Chives"],
    calories: 310,
    healthAdvantages: "Quinoa provides complete protein with all 9 essential amino acids. Crispy preparation adds satisfying texture without excess oil. Avocado tartare delivers healthy fats. Balsamic contains polyphenols."
  },
  {
    id: "su6", name: "Truffle Tempura Roll", description: "Asparagus tempura, spicy mayo, truffle butter", price: 609,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Sushi rice", "Nori", "Asparagus tempura", "Spicy mayo", "Truffle butter", "Sesame seeds", "Micro herbs"],
    calories: 380,
    healthAdvantages: "Asparagus is rich in folate, Vitamin K, and the prebiotic fiber inulin that feeds beneficial gut bacteria. Truffle adds complex flavor at minimal calories. Nori provides essential trace minerals."
  },
  {
    id: "su7", name: "Nigiri – Verde Silk", description: "Ripe avocado over seasoned rice", price: 609,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Seasoned sushi rice", "Ripe avocado", "Wasabi", "Soy sauce", "Pickled ginger", "Micro shiso"],
    calories: 240,
    healthAdvantages: "Avocado nigiri is a plant-based sushi with heart-healthy fats. Wasabi contains isothiocyanates with antimicrobial properties. Pickled ginger aids digestion. Light and nutrient-dense."
  },
  {
    id: "su8", name: "Nigiri - Golden Cloud", description: "Velvety cream cheese, slightly torched", price: 609,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Seasoned sushi rice", "Cream cheese", "Torch-caramelized top", "Truffle oil", "Chives", "Sesame seeds"],
    calories: 260,
    healthAdvantages: "Cream cheese provides calcium and protein. Torching creates a unique flavor through Maillard reaction. Chives are rich in Vitamin K and allicin. A decadent yet portion-controlled indulgence."
  },
  {
    id: "su9", name: "Nigiri - Sunset Nigiri", description: "Charred red & yellow peppers, brushed with soy", price: 609,
    category: "sushi", categoryLabel: "Sushi", categorySectionTitle: "The Roll Call",
    ingredients: ["Seasoned sushi rice", "Charred red bell pepper", "Charred yellow bell pepper", "Soy glaze", "Sesame seeds", "Micro herbs"],
    calories: 220,
    healthAdvantages: "Bell peppers provide more Vitamin C than oranges. Charring enhances smoky flavor while retaining nutrients. Low calorie and high in beta-carotene. Soy provides plant-based amino acids."
  },

  // ═══════════ DIM SUM - Stream & Dream ═══════════
  {
    id: "ds1", name: "Edamame Truffle", description: "Edamame in truffle-flavoured broth", price: 569,
    category: "dim-sum", categoryLabel: "Dim Sum", categorySectionTitle: "Stream & Dream",
    ingredients: ["Dim sum wrapper", "Edamame filling", "Truffle oil", "Light vegetable broth", "Ginger", "Soy sauce", "Sesame oil"],
    calories: 280,
    healthAdvantages: "Edamame provides complete plant protein and isoflavones supporting bone health. Truffle oil adds luxury flavor without excessive calories. Steaming preserves maximum nutrients."
  },
  {
    id: "ds2", name: "Glass Garden", description: "Lotus root, carrot, celery, water chestnut", price: 569,
    category: "dim-sum", categoryLabel: "Dim Sum", categorySectionTitle: "Stream & Dream",
    ingredients: ["Crystal dumpling wrapper", "Lotus root", "Carrot", "Celery", "Water chestnut", "Ginger", "Sesame oil", "Light soy"],
    calories: 240,
    healthAdvantages: "Lotus root is rich in Vitamin C, potassium, and dietary fiber. Water chestnuts provide resistant starch. Crystal wrapper is lighter than regular dough. Low-calorie steamed preparation preserves nutrients."
  },
  {
    id: "ds3", name: "Bangkok Silk", description: "Vegetables, peanut, coconut milk", price: 569,
    category: "dim-sum", categoryLabel: "Dim Sum", categorySectionTitle: "Stream & Dream",
    ingredients: ["Dim sum wrapper", "Mixed Asian vegetables", "Roasted peanuts", "Coconut milk", "Lemongrass", "Kaffir lime", "Thai chilli"],
    calories: 300,
    healthAdvantages: "Coconut milk provides lauric acid with antiviral properties. Lemongrass aids digestion and has citral with calming effects. Peanuts offer resveratrol and healthy fats. Thai-inspired healing ingredients."
  },
  {
    id: "ds4", name: "Umami Cloud", description: "King oyster and shimeji mushroom, soft cheese", price: 589,
    category: "dim-sum", categoryLabel: "Dim Sum", categorySectionTitle: "Stream & Dream",
    ingredients: ["Dim sum wrapper", "King oyster mushroom", "Shimeji mushroom", "Soft cream cheese", "White pepper", "Spring onion", "Truffle oil"],
    calories: 310,
    healthAdvantages: "King oyster mushrooms are rich in ergothioneine, a powerful cellular antioxidant. Shimeji provides beta-glucans for immune health. Steamed preparation retains all mushroom nutrients and beneficial compounds."
  },
  {
    id: "ds5", name: "Midnight Garlic", description: "Broccoli, carrot, lotus root, water chestnut, black garlic oil", price: 589,
    category: "dim-sum", categoryLabel: "Dim Sum", categorySectionTitle: "Stream & Dream",
    ingredients: ["Dim sum wrapper", "Broccoli", "Carrot", "Lotus root", "Water chestnut", "Black garlic oil", "Soy sauce", "Ginger"],
    calories: 270,
    healthAdvantages: "Black garlic contains double the antioxidants of raw garlic through fermentation. Broccoli's sulforaphane supports cellular detoxification. A powerful combination of cruciferous and fermented ingredients."
  },
  {
    id: "ds6", name: "Green Silk", description: "Spinach & Cheese", price: 549,
    category: "dim-sum", categoryLabel: "Dim Sum", categorySectionTitle: "Stream & Dream",
    ingredients: ["Green spinach-infused wrapper", "Spinach", "Cream cheese", "Garlic", "White pepper", "Sesame oil"],
    calories: 260,
    healthAdvantages: "Double spinach (in wrapper and filling) provides concentrated iron, Vitamin K, and folate. Cream cheese adds calcium. Green wrapper contains chlorophyll with detoxifying properties."
  },

  // ═══════════ BAO - Bao Down ═══════════
  {
    id: "ba1", name: "Tempura Vegetable Bao", description: "Crispy tempura veg with sriracha sambal oelek", price: 529,
    category: "bao", categoryLabel: "Bao", categorySectionTitle: "Bao Down",
    ingredients: ["Steamed bao bun", "Tempura vegetables (sweet potato, broccoli, bell pepper)", "Sriracha sambal oelek", "Pickled daikon", "Cucumber", "Sesame seeds"],
    calories: 340,
    healthAdvantages: "Steamed bao buns are lower in fat than fried alternatives. Tempura vegetables provide fiber and vitamins. Sambal oelek capsaicin boosts metabolism. Pickled daikon aids digestion with probiotics."
  },
  {
    id: "ba2", name: "Crispy Mushroom Bao", description: "Golden fried mushroom, black bean sauce", price: 549,
    category: "bao", categoryLabel: "Bao", categorySectionTitle: "Bao Down",
    ingredients: ["Steamed bao bun", "Golden fried king oyster mushroom", "Black bean sauce", "Pickled vegetables", "Fresh cilantro", "Toasted sesame"],
    calories: 360,
    healthAdvantages: "King oyster mushrooms have a meaty texture with high protein content. Black beans provide plant protein and antioxidant anthocyanins. Fermented black bean sauce offers probiotic benefits."
  },
  {
    id: "ba3", name: "Peanut Tofu Bao", description: "Crisp tofu, Thai peanut sauce", price: 529,
    category: "bao", categoryLabel: "Bao", categorySectionTitle: "Bao Down",
    ingredients: ["Steamed bao bun", "Crispy fried tofu", "Thai peanut sauce", "Pickled carrots", "Fresh cucumber", "Crushed peanuts", "Cilantro", "Lime"],
    calories: 350,
    healthAdvantages: "Tofu provides complete plant protein and isoflavones for hormonal balance. Peanuts add healthy fats and niacin. A plant-based protein powerhouse in a fluffy steamed bun."
  },

  // ═══════════ SMALL PLATES - Little Bites, Big Impact ═══════════
  {
    id: "sp1", name: "Edamame – Sea Salt / Shio", description: "Classic salted edamame", price: 299,
    category: "small-plates", categoryLabel: "Small Plates (Asian)", categorySectionTitle: "Little Bites, Big Impact",
    ingredients: ["Whole edamame pods", "Sea salt", "Steamed"],
    calories: 190,
    healthAdvantages: "Edamame provides 17g protein per cup — a complete plant protein. Rich in folate, Vitamin K, and manganese. Contains isoflavones linked to reduced heart disease and cancer risk."
  },
  {
    id: "sp2", name: "Edamame – Chilli Garlic", description: "Edamame tossed in chilli garlic oil", price: 299,
    category: "small-plates", categoryLabel: "Small Plates (Asian)", categorySectionTitle: "Little Bites, Big Impact",
    ingredients: ["Edamame pods", "Chilli garlic oil", "Red chilli flakes", "Toasted garlic", "Sesame seeds", "Sea salt"],
    calories: 220,
    healthAdvantages: "Same protein benefits as regular edamame plus garlic's allicin for immune support. Chilli capsaicin increases metabolic rate. Sesame seeds add calcium and zinc."
  },
  {
    id: "sp3", name: "Edamame – Parmesan Truffle", description: "Truffle oil, grated parmesan, edamame", price: 329,
    category: "small-plates", categoryLabel: "Small Plates (Asian)", categorySectionTitle: "Little Bites, Big Impact",
    ingredients: ["Edamame pods", "Truffle oil", "Grated Parmesan", "Black pepper", "Sea salt"],
    calories: 250,
    healthAdvantages: "Combines edamame's complete plant protein with parmesan's calcium and Vitamin K2. Truffle oil provides complex flavor at minimal calories. A protein-rich, satisfying appetizer."
  },
  {
    id: "sp4", name: "Radish Cake", description: "Crispy radish cake, onion, chilli, pepper salt", price: 329,
    category: "small-plates", categoryLabel: "Small Plates (Asian)", categorySectionTitle: "Little Bites, Big Impact",
    ingredients: ["Daikon radish", "Rice flour", "Green onion", "Red chilli", "White pepper", "Sea salt", "Soy sauce"],
    calories: 280,
    healthAdvantages: "Daikon radish aids digestion and contains enzymes that break down starch. Low in calories but high in Vitamin C. Rice flour is naturally gluten-free. A traditional dim sum staple with digestive benefits."
  },
  {
    id: "sp5", name: "Mozzarella Corn Dog", description: "Mozzarella sticks, mustard, mayo, gochujang dip", price: 379,
    category: "small-plates", categoryLabel: "Small Plates (Asian)", categorySectionTitle: "Little Bites, Big Impact",
    ingredients: ["Mozzarella sticks", "Cornmeal batter", "Yellow mustard", "Japanese mayo", "Gochujang dip", "Sugar coating"],
    calories: 380,
    healthAdvantages: "Mozzarella provides calcium and protein. Gochujang fermented paste contains probiotics and capsaicin. A fun sharing snack that provides calcium from cheese."
  },

  // ═══════════ LARGE PLATES - The Big Bowl Theory ═══════════
  {
    id: "lp1", name: "Quinotto del Bosque", description: "Quinoa, mushroom, ají Amarillo cheese", price: 629,
    category: "large-plates", categoryLabel: "Large Plates (Asian)", categorySectionTitle: "The Big Bowl Theory",
    ingredients: ["Quinoa (risotto-style)", "Mixed wild mushrooms", "Ají Amarillo chilli", "Aged cheese", "Vegetable stock", "Parmesan", "Butter", "Fresh herbs"],
    calories: 520,
    healthAdvantages: "Quinoa provides complete protein with all essential amino acids. Wild mushrooms offer diverse beta-glucans. Ají Amarillo is rich in Vitamin A and capsaicin. A protein-rich alternative to traditional risotto."
  },
  {
    id: "lp2", name: "Tteok-bokki", description: "Korean rice cakes, cabbage, gochujang, garlic", price: 629,
    category: "large-plates", categoryLabel: "Large Plates (Asian)", categorySectionTitle: "The Big Bowl Theory",
    ingredients: ["Korean rice cakes (tteok)", "Napa cabbage", "Gochujang paste", "Garlic", "Soy sauce", "Sugar", "Spring onion", "Sesame seeds", "Fish cake (veg version)"],
    calories: 450,
    healthAdvantages: "Gochujang is a fermented paste rich in capsaicin and beneficial bacteria. Rice cakes are gluten-free and provide sustained energy. Cabbage offers Vitamin C and fiber. Korean comfort food with probiotic benefits."
  },
  {
    id: "lp3", name: "Korean Ramen", description: "Wheat noodles, vegetable broth, chili oil, tofu, greens", price: 599,
    category: "large-plates", categoryLabel: "Large Plates (Asian)", categorySectionTitle: "The Big Bowl Theory",
    ingredients: ["Wheat ramen noodles", "Rich vegetable broth", "Chilli oil", "Silken tofu", "Baby bok choy", "Mushrooms", "Corn", "Nori", "Soft-boiled egg", "Spring onion"],
    calories: 480,
    healthAdvantages: "Warm broth-based meals support hydration and digestion. Tofu provides plant protein and isoflavones. Bok choy is rich in calcium and Vitamin C. Nori adds iodine for thyroid function."
  },
  {
    id: "lp4", name: "Spicy Dan Dan Noodles", description: "Sichuan-style spiced noodles, chilli oil, sesame", price: 599,
    category: "large-plates", categoryLabel: "Large Plates (Asian)", categorySectionTitle: "The Big Bowl Theory",
    ingredients: ["Wheat noodles", "Sichuan chilli oil", "Tahini/sesame paste", "Soy sauce", "Black vinegar", "Sichuan peppercorn", "Peanuts", "Preserved vegetables", "Green onion"],
    calories: 510,
    healthAdvantages: "Sichuan peppercorn contains hydroxy-alpha sanshool which has numbing anti-inflammatory effects. Sesame paste provides calcium and healthy fats. Black vinegar aids digestion. Peanuts add protein and niacin."
  },

  // ═══════════ CURRIES - Soul Bowls ═══════════
  {
    id: "cu1", name: "Green Curry", description: "Thai basil, coriander, coconut milk", price: 599,
    category: "curries", categoryLabel: "Curries", categorySectionTitle: "Soul Bowls",
    ingredients: ["Green curry paste", "Coconut milk", "Thai basil", "Fresh coriander", "Bamboo shoots", "Thai eggplant", "Bell peppers", "Kaffir lime leaves", "Palm sugar", "Jasmine rice"],
    calories: 520,
    healthAdvantages: "Coconut milk's lauric acid has antimicrobial and antiviral properties. Thai basil provides eugenol for anti-inflammation. Kaffir lime leaves aid digestion. A warming, immunity-boosting curry."
  },
  {
    id: "cu2", name: "Balinese Curry", description: "Curry leaves, coconut milk, sweet spice blend", price: 599,
    category: "curries", categoryLabel: "Curries", categorySectionTitle: "Soul Bowls",
    ingredients: ["Balinese spice paste (bumbu)", "Coconut milk", "Curry leaves", "Lemongrass", "Galangal", "Turmeric", "Sweet potatoes", "Green beans", "Tofu", "Steamed rice"],
    calories: 530,
    healthAdvantages: "Turmeric curcumin is a powerful anti-inflammatory. Galangal contains galangin with antifungal properties. Curry leaves are rich in iron and folic acid. Sweet potatoes add beta-carotene and fiber."
  },
  {
    id: "cu3", name: "Khaupak Green Curry with Jasmine Rice", description: "Northern Thai green curry served with fragrant jasmine rice", price: 629,
    category: "curries", categoryLabel: "Curries", categorySectionTitle: "Soul Bowls",
    ingredients: ["Northern Thai green curry paste", "Coconut cream", "Mixed vegetables", "Thai basil", "Green peppercorn", "Krachai (lesser galangal)", "Jasmine rice", "Crispy shallots"],
    calories: 550,
    healthAdvantages: "Green peppercorns are rich in Vitamin K and iron. Krachai (lesser galangal) has potent antibacterial properties. Northern Thai preparation uses more herbs and less sugar. Jasmine rice provides steady energy."
  },
  {
    id: "cu4", name: "Formation Rice With Curry", description: "Artfully plated formation rice with curry of the day", price: 629,
    category: "curries", categoryLabel: "Curries", categorySectionTitle: "Soul Bowls",
    ingredients: ["Steamed basmati rice", "Curry of the day", "Raita", "Papadum", "Pickled vegetables", "Fresh herbs", "Assorted condiments"],
    calories: 540,
    healthAdvantages: "A balanced plate with complex carbs, protein, and healthy fats from curry. Raita provides cooling probiotics. Papadum adds protein from lentil flour. Pickled vegetables support gut health."
  },

  // ═══════════ STAPLES - The Foundation ═══════════
  {
    id: "st1", name: "Japchae", description: "Sweet potato glass noodles, carrot, pepper, onion, soy", price: 509,
    category: "staples", categoryLabel: "Staples", categorySectionTitle: "The Foundation",
    ingredients: ["Sweet potato glass noodles", "Julienned carrot", "Bell pepper", "Onion", "Spinach", "Mushroom", "Soy sauce", "Sesame oil", "Toasted sesame seeds", "Garlic"],
    calories: 380,
    healthAdvantages: "Sweet potato noodles are naturally gluten-free and lower glycemic than wheat. Sesame oil provides sesamol with antioxidant properties. A balanced Korean dish rich in vegetables and plant-based nutrients."
  },
  {
    id: "st2", name: "Pan Fried Noodles", description: "Stir-fried vegetables in garlic butter or spicy sauce", price: 499,
    category: "staples", categoryLabel: "Staples", categorySectionTitle: "The Foundation",
    ingredients: ["Egg noodles", "Mixed vegetables (bok choy, carrot, cabbage)", "Garlic butter or spicy sauce", "Soy sauce", "Sesame oil", "Spring onion", "Bean sprouts"],
    calories: 430,
    healthAdvantages: "Quick stir-frying preserves vegetable nutrients. Bean sprouts are rich in Vitamin C and folate. Garlic provides allicin for cardiovascular health. A well-balanced dish with carbs, fiber, and micronutrients."
  },

  // ═══════════ DESSERTS - Sweet Finales ═══════════
  {
    id: "de1", name: "Bali's Sunrise", description: "Coconut Pastry Cream, moist coconut flavour with pineapple compote, chocolate garnish & torino chocolate coin", price: 479,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Coconut pastry cream", "Desiccated coconut sponge", "Pineapple compote", "Dark chocolate garnish", "Torino chocolate coin", "Coconut flakes"],
    calories: 420,
    healthAdvantages: "Coconut provides medium-chain triglycerides (MCTs) that are quickly converted to energy. Pineapple bromelain aids digestion. Dark chocolate offers flavonoid antioxidants. A tropical indulgence with functional benefits."
  },
  {
    id: "de2", name: "Forest Cherry", description: "Chocolate milk ganache mousse inside a dark cherry compote", price: 479,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Milk chocolate ganache mousse", "Dark cherry compote", "Chocolate sponge", "Cocoa powder", "Fresh cherries", "Cream"],
    calories: 440,
    healthAdvantages: "Cherries contain melatonin aiding sleep and anthocyanins reducing inflammation. Dark chocolate provides flavonoids for heart health. A mood-elevating dessert with antioxidant benefits."
  },
  {
    id: "de3", name: "Mastic Mushroom", description: "Cheesecake with strawberry compote", price: 499,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Cream cheese", "Digestive biscuit base", "Strawberry compote", "Mastic resin", "Whipped cream", "Gelatin", "Vanilla"],
    calories: 460,
    healthAdvantages: "Mastic resin has scientifically proven antibacterial properties and aids digestion. Strawberries provide Vitamin C and ellagic acid. Cream cheese adds calcium and protein."
  },
  {
    id: "de4", name: "Choco Bliss Teddy Bear", description: "Ganache & almond Sponge Cake", price: 499,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Dark chocolate ganache", "Almond sponge cake", "Cocoa butter", "Almonds", "Cream", "Vanilla bean", "Sugar"],
    calories: 480,
    healthAdvantages: "Almonds provide Vitamin E and healthy fats. Dark chocolate contains flavonoids supporting cardiovascular health. A delightful artisanal dessert with nutty nutritional benefits."
  },
  {
    id: "de5", name: "Crimson Core", description: "Vanilla ganache with cinnamon apple colish", price: 479,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["White chocolate vanilla ganache", "Cinnamon apple compote", "Buttery pastry", "Ceylon cinnamon", "Fresh apple", "Vanilla bean"],
    calories: 430,
    healthAdvantages: "Apples provide pectin fiber and quercetin antioxidant. Ceylon cinnamon helps regulate blood sugar. Vanilla contains vanillin with mood-enhancing and anti-inflammatory properties."
  },
  {
    id: "de6", name: "Ferrero Rocher Platter", description: "Hazelnut mousse, hazelnut crémeux, chocolate with hazelnut crumbs - golden indulgence", price: 549,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Hazelnut mousse", "Hazelnut crémeux", "Dark chocolate coating", "Crushed hazelnuts", "Gold leaf", "Praline paste", "Wafer"],
    calories: 520,
    healthAdvantages: "Hazelnuts are excellent sources of Vitamin E, copper, and manganese. They contain proanthocyanidins supporting heart health. Dark chocolate adds flavonoid antioxidants. A luxurious nutty indulgence."
  },
  {
    id: "de7", name: "Rokeby's Sticky Toffee Pudding", description: "Cinnamon Ice Cream. Sesame Disc. Vanilla Caramel, Roasted Salted Nuts", price: 549,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Date sponge", "Toffee sauce", "Cinnamon ice cream", "Sesame tuile", "Vanilla caramel", "Roasted mixed nuts (almonds, cashews)", "Sea salt"],
    calories: 560,
    healthAdvantages: "Dates in the sponge provide natural sweetness with iron and potassium. Mixed nuts add protein and healthy fats. Cinnamon supports blood sugar regulation. A comforting, date-sweetened classic."
  },
  {
    id: "de8", name: "Torino Special Pistachio Tiramisu", description: "House tiramisu with pistachio crème & espresso soak", price: 619,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Mascarpone cream", "Pistachio crème", "Espresso-soaked ladyfingers", "Crushed pistachios", "Cocoa powder", "Eggs", "Sugar"],
    calories: 490,
    healthAdvantages: "Pistachios are rich in lutein and zeaxanthin for eye health and contain more protein than most nuts. Espresso provides antioxidants. Mascarpone adds calcium. The house signature dessert."
  },
  {
    id: "de9", name: "Mango Tiramisu", description: "Alphonso mango tiramisu, mascarpone, ladyfingers", price: 579,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Mascarpone cream", "Alphonso mango puree", "Mango-soaked ladyfingers", "Fresh mango slices", "Passion fruit coulis", "Cardamom"],
    calories: 470,
    healthAdvantages: "Alphonso mango is rich in Vitamin A, C, and beta-carotene for skin health. Mascarpone provides calcium and protein. Cardamom aids digestion and freshens breath. A tropical twist on an Italian classic."
  },
  {
    id: "de10", name: "Tiramisu Cannelloni", description: "Cannelloni shells filled with tiramisu cream, cocoa dusted", price: 579,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Cannelloni pasta shells", "Tiramisu cream (mascarpone, coffee)", "Cocoa powder", "Espresso", "Dark chocolate shavings", "Vanilla"],
    calories: 460,
    healthAdvantages: "Creative presentation combining pasta and dessert. Espresso's chlorogenic acid is a potent antioxidant. Mascarpone provides protein and calcium. Cocoa flavonoids support brain function."
  },
  {
    id: "de11", name: "Vanilla Cream Brûlée Bomboloni", description: "Filled Italian doughnuts, brûlée sugar crust, vanilla pastry cream", price: 449,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Bomboloni dough", "Vanilla pastry cream", "Caramelized sugar crust", "Vanilla bean", "Eggs", "Butter", "Powdered sugar"],
    calories: 410,
    healthAdvantages: "Eggs provide complete protein and choline for brain health. Vanilla beans contain vanillin with antioxidant properties. Italian bomboloni are traditionally lighter than regular doughnuts."
  },
  {
    id: "de12", name: "Brioche French Toast", description: "Cream Cheese, Honey, Nutella, Banana, Ricotta & berries; with maple syrup & toasted nuts", price: 579,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Brioche bread", "Cream cheese", "Honey", "Nutella", "Banana", "Ricotta", "Mixed berries", "Maple syrup", "Powdered sugar", "Toasted nuts"],
    calories: 580,
    healthAdvantages: "Berries provide anthocyanin antioxidants. Banana adds potassium and natural sweetness. Ricotta provides whey protein and calcium. Toasted nuts contribute healthy fats and Vitamin E. A brunch favorite."
  },
  {
    id: "de13", name: "Classic Fudgy Brownie", description: "Dense, fudgy dark chocolate brownie", price: 229,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Dark chocolate (70%)", "Butter", "Eggs", "Sugar", "Flour", "Cocoa powder", "Vanilla extract", "Sea salt"],
    calories: 320,
    healthAdvantages: "Dark chocolate at 70% cocoa provides significant flavonoid antioxidants. Contains theobromine that improves mood and provides gentle stimulation. Eggs add protein and B vitamins."
  },
  {
    id: "de14", name: "Peanut Butter Swirl Brownie", description: "Dark chocolate brownie with peanut butter ribbon", price: 249,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Dark chocolate", "Creamy peanut butter", "Butter", "Eggs", "Sugar", "Flour", "Vanilla", "Sea salt"],
    calories: 380,
    healthAdvantages: "Peanut butter provides plant protein, niacin, and heart-healthy monounsaturated fats. Combined with dark chocolate antioxidants. A protein-rich treat that satisfies sweet and savory cravings."
  },
  {
    id: "de15", name: "Strawberry Cheesecake Brownie", description: "Fudgy brownie with strawberry cheesecake layer", price: 329,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Dark chocolate brownie base", "Cream cheese", "Strawberry compote", "Eggs", "Vanilla", "Sugar", "Graham cracker crumbs"],
    calories: 400,
    healthAdvantages: "Strawberries are rich in Vitamin C and ellagic acid with anti-cancer properties. Cream cheese provides calcium. Dark chocolate base delivers antioxidant flavonoids. A layered treat with fruity nutrition."
  },
  {
    id: "de16", name: "Biscoff Brownie", description: "Dark chocolate brownie with biscoff swirl & crumble", price: 329,
    category: "desserts", categoryLabel: "Desserts", categorySectionTitle: "Sweet Finales",
    ingredients: ["Dark chocolate", "Biscoff spread", "Biscoff cookie crumble", "Butter", "Eggs", "Sugar", "Flour", "Cinnamon", "Sea salt"],
    calories: 410,
    healthAdvantages: "Cinnamon in Biscoff spice supports blood sugar regulation. Dark chocolate provides flavonoid antioxidants for heart health. Best enjoyed as an indulgent treat in moderation."
  },
];

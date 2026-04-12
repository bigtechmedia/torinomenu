export const categories = [
  { id: "all", name: "All" },
  { id: "juices", name: "Juices" },
  { id: "shakes", name: "Shakes" },
  { id: "smoothies", name: "Smoothies" },
  { id: "hot-coffee", name: "Hot Coffee" },
  { id: "iced-coffee", name: "Iced Coffee" },
  { id: "manual-brews", name: "Manual Brews" },
  { id: "frappes", name: "Frappes" },
  { id: "hot-chocolate", name: "Hot Chocolate" },
  { id: "iced-latte", name: "Iced Latte" },
  { id: "salads", name: "Salads" },
  { id: "breads", name: "Breads" },
  { id: "continental", name: "Continental" },
  { id: "pasta", name: "Pasta" },
  { id: "pizza", name: "Pizza" },
  { id: "rice-bowls", name: "Rice Bowls" },
  { id: "ceviche", name: "Ceviche" },
  { id: "sushi", name: "Sushi" },
  { id: "dim-sum", name: "Dim Sum" },
  { id: "bao", name: "Bao" },
  { id: "small-plates", name: "Small Plates" },
  { id: "large-plates", name: "Large Plates" },
  { id: "curries", name: "Curries" },
  { id: "staples", name: "Staples" },
  { id: "desserts", name: "Desserts" },
];

export const menuItems = [
  // ═══════════ JUICES - Pressed & Poured ═══════════
  {
    id: "j1", name: "Seasonal Fresh Juice", description: "Ask For Options", price: 229,
    category: "juices", categoryLabel: "Juices", categorySectionTitle: "Pressed & Poured",
    ingredients: ["Seasonal fresh fruits", "Cold-pressed extraction", "No added sugar", "No preservatives"],
    calories: 120,
    healthAdvantages: "Rich in natural vitamins and antioxidants. Cold-pressing preserves live enzymes and nutrients, supporting immune function, skin health, and natural hydration."
  },
  {
    id: "j2", name: "Beetroot Liver Cleanser", description: "Beet, Carrot, Apple, Lemon & Ginger", price: 249,
    category: "juices", categoryLabel: "Juices", categorySectionTitle: "Pressed & Poured",
    ingredients: ["Fresh beetroot", "Carrot", "Green apple", "Lemon juice", "Fresh ginger root"],
    calories: 135,
    healthAdvantages: "Beetroot contains betalains that support liver detoxification. Ginger aids digestion and reduces inflammation. Carrots provide beta-carotene for eye health. Apple adds natural sweetness with pectin fiber."
  },
  {
    id: "j3", name: "Nature's Gatorade", description: "Fresh Pineapple Juice, Watermelon Juice, Hibiscus Tea & Lime", price: 249,
    category: "juices", categoryLabel: "Juices", categorySectionTitle: "Pressed & Poured",
    ingredients: ["Fresh pineapple juice", "Watermelon juice", "Brewed hibiscus tea", "Fresh lime juice", "Natural electrolytes"],
    calories: 145,
    healthAdvantages: "Natural electrolyte replenishment from watermelon's potassium and magnesium. Pineapple contains bromelain for anti-inflammatory benefits. Hibiscus tea is rich in anthocyanins that lower blood pressure."
  },
  {
    id: "j4", name: "Hormone Balancing", description: "Beet, Ginger, Pomegranate & Turmeric", price: 269,
    category: "juices", categoryLabel: "Juices", categorySectionTitle: "Pressed & Poured",
    ingredients: ["Fresh beetroot", "Ginger root", "Pomegranate juice", "Fresh turmeric root", "Black pepper (piperine)"],
    calories: 140,
    healthAdvantages: "Turmeric's curcumin is a powerful anti-inflammatory, enhanced by piperine for 2000% better absorption. Pomegranate supports estrogen balance. Beetroot improves blood flow and oxygen delivery."
  },
  {
    id: "j5", name: "Energy Boost (Build Your Juice)", description: "Orange, Mango, Carrot & Ginger", price: 299,
    category: "juices", categoryLabel: "Juices", categorySectionTitle: "Pressed & Poured",
    ingredients: ["Fresh orange juice", "Alphonso mango", "Carrot", "Ginger root", "Optional add-ins"],
    calories: 185,
    healthAdvantages: "High in Vitamin C from oranges boosting collagen production and immunity. Mango provides Vitamin A for skin health. Carrot beta-carotene supports vision. Ginger stimulates metabolism and digestion."
  },

  // ═══════════ SHAKES - The Shake Lab ═══════════
  {
    id: "s1", name: "Fig & Honey Shake", description: "Fresh figs, raw honey, chilled milk", price: 429,
    category: "shakes", categoryLabel: "Shakes", categorySectionTitle: "The Shake Lab",
    ingredients: ["Fresh ripe figs", "Raw organic honey", "Chilled whole milk", "Vanilla extract", "Ice"],
    calories: 380,
    healthAdvantages: "Figs are rich in dietary fiber, potassium, and calcium supporting bone density. Raw honey contains natural antibacterial properties and antioxidants. A good source of quick energy and natural sugars."
  },
  {
    id: "s2", name: "Roasted Almond & Dates", description: "Caramelised almonds, Medjool dates, cold milk", price: 429,
    category: "shakes", categoryLabel: "Shakes", categorySectionTitle: "The Shake Lab",
    ingredients: ["Caramelised roasted almonds", "Medjool dates", "Cold whole milk", "Cinnamon", "Cardamom"],
    calories: 420,
    healthAdvantages: "Almonds provide healthy monounsaturated fats and Vitamin E for heart health. Dates are rich in iron, potassium, and natural fiber. Excellent source of sustained energy without refined sugar."
  },
  {
    id: "s3", name: "Strawberry Cheesecake Shake", description: "Strawberry coulis, cream cheese, vanilla", price: 429,
    category: "shakes", categoryLabel: "Shakes", categorySectionTitle: "The Shake Lab",
    ingredients: ["Fresh strawberry coulis", "Cream cheese", "Vanilla bean extract", "Whole milk", "Graham cracker crumbs", "Whipped cream"],
    calories: 460,
    healthAdvantages: "Strawberries are rich in Vitamin C, manganese, and anthocyanins which protect heart health. Cream cheese provides calcium and protein. A satisfying treat with antioxidant benefits."
  },
  {
    id: "s4", name: "Tiramisu Coffee Shake", description: "Espresso, mascarpone, cocoa dust", price: 429,
    category: "shakes", categoryLabel: "Shakes", categorySectionTitle: "The Shake Lab",
    ingredients: ["Double shot espresso", "Mascarpone cheese", "Cocoa powder", "Ladyfinger crumbs", "Whole milk", "Vanilla"],
    calories: 440,
    healthAdvantages: "Espresso provides caffeine for mental alertness and contains polyphenol antioxidants. Cocoa is rich in flavonoids supporting cardiovascular health. Mascarpone provides calcium and healthy fats."
  },
  {
    id: "s5", name: "Cotton Candy Shake", description: "Blue cotton candy, vanilla, spun sugar garnish", price: 319,
    category: "shakes", categoryLabel: "Shakes", categorySectionTitle: "The Shake Lab",
    ingredients: ["Cotton candy", "Vanilla ice cream", "Whole milk", "Blue food coloring (natural)", "Spun sugar garnish"],
    calories: 390,
    healthAdvantages: "A fun indulgent treat providing calcium from milk and ice cream. Best enjoyed as an occasional treat. Milk provides essential Vitamin D and B12."
  },
  {
    id: "s6", name: "Almond Milk Vegan Shake", description: "Banana, almond milk, dates & cinnamon", price: 499,
    category: "shakes", categoryLabel: "Shakes", categorySectionTitle: "The Shake Lab",
    ingredients: ["Ripe banana", "Unsweetened almond milk", "Medjool dates", "Ceylon cinnamon", "Flaxseed"],
    calories: 310,
    healthAdvantages: "100% plant-based and dairy-free. Bananas provide potassium for heart rhythm and muscle function. Cinnamon helps regulate blood sugar levels. Flaxseed adds omega-3 fatty acids and lignans."
  },

  // ═══════════ SMOOTHIES - The OG Smoothies ═══════════
  {
    id: "sm1", name: "The Original Glow", description: "Mango, Banana, Yogurt, Pineapple & Milk", price: 469,
    category: "smoothies", categoryLabel: "Smoothies", categorySectionTitle: "The OG Smoothies",
    ingredients: ["Alphonso mango", "Ripe banana", "Greek yogurt", "Fresh pineapple", "Whole milk", "Honey"],
    calories: 340,
    healthAdvantages: "Mango is rich in Vitamin A and C for glowing skin. Yogurt provides probiotics for gut health. Pineapple's bromelain enzyme aids protein digestion and reduces bloating."
  },
  {
    id: "sm2", name: "OG Vitality", description: "Lemon, Apple, Tomato & Carrot", price: 469,
    category: "smoothies", categoryLabel: "Smoothies", categorySectionTitle: "The OG Smoothies",
    ingredients: ["Fresh lemon juice", "Green apple", "Vine tomato", "Carrot", "Celery", "Ginger"],
    calories: 130,
    healthAdvantages: "Low-calorie nutrient powerhouse. Tomato lycopene is a powerful antioxidant protecting cells. Lemon alkalizes the body and supports detoxification. Carrot provides beta-carotene for vision health."
  },
  {
    id: "sm3", name: "OG Fresh Press", description: "Banana, Almond, Avocado & Milk", price: 499,
    category: "smoothies", categoryLabel: "Smoothies", categorySectionTitle: "The OG Smoothies",
    ingredients: ["Ripe banana", "Raw almonds", "Fresh avocado", "Whole milk", "Honey", "Vanilla"],
    calories: 420,
    healthAdvantages: "Avocado provides heart-healthy monounsaturated fats and potassium. Almonds add Vitamin E and magnesium. Banana offers natural energy from potassium and natural sugars. Great for sustained energy."
  },
  {
    id: "sm4", name: "OG Smooth Operator", description: "Chef's Rotating Avocado & Milk - Creamy & Filling", price: 499,
    category: "smoothies", categoryLabel: "Smoothies", categorySectionTitle: "The OG Smoothies",
    ingredients: ["Fresh avocado", "Whole milk", "Chef's seasonal ingredients", "Honey", "Ice"],
    calories: 390,
    healthAdvantages: "Avocado is loaded with over 20 vitamins and minerals including folate and Vitamin K. Healthy fats improve nutrient absorption from other foods. Supports brain health and reduces inflammation."
  },
  {
    id: "sm5", name: "Berry Smoothie", description: "Mixed Berries, Greek Yogurt, Chia Seeds & Almond Milk", price: 499,
    category: "smoothies", categoryLabel: "Smoothies", categorySectionTitle: "The OG Smoothies",
    ingredients: ["Blueberries", "Raspberries", "Strawberries", "Greek yogurt", "Chia seeds", "Almond milk"],
    calories: 280,
    healthAdvantages: "Berries are among the highest antioxidant foods, protecting against oxidative stress and aging. Chia seeds provide omega-3s and 10g fiber per ounce. Greek yogurt adds protein and probiotics for gut health."
  },
  {
    id: "sm6", name: "Tropical Smoothie", description: "Mango, Pineapple, Banana, Flax Seeds & Coconut Water", price: 499,
    category: "smoothies", categoryLabel: "Smoothies", categorySectionTitle: "The OG Smoothies",
    ingredients: ["Alphonso mango", "Fresh pineapple", "Ripe banana", "Flax seeds", "Coconut water"],
    calories: 320,
    healthAdvantages: "Coconut water is a natural isotonic drink rich in electrolytes. Flax seeds provide alpha-linolenic acid (ALA omega-3) for heart health. Tropical fruits deliver high Vitamin C for collagen synthesis and immunity."
  },
  {
    id: "sm7", name: "Green Smoothie", description: "Avocado, Spinach, Cucumber, Apple & Water", price: 499,
    category: "smoothies", categoryLabel: "Smoothies", categorySectionTitle: "The OG Smoothies",
    ingredients: ["Fresh avocado", "Baby spinach", "Cucumber", "Green apple", "Filtered water", "Lime juice"],
    calories: 210,
    healthAdvantages: "Spinach is rich in iron, folate, and Vitamin K for bone health. Cucumber provides silica for skin and connective tissue. Green apple adds pectin fiber for digestive health. Excellent for detoxification."
  },

  // ═══════════ HOT COFFEE - Morning Rituals ═══════════
  {
    id: "hc1", name: "Espresso", description: "Single origin, precision pulled", price: 169,
    category: "hot-coffee", categoryLabel: "Hot Coffee", categorySectionTitle: "Morning Rituals",
    ingredients: ["Single-origin Arabica beans", "Precision-pulled at 9 bar pressure", "18g dose"],
    calories: 5,
    healthAdvantages: "Nearly zero calories. Espresso is rich in polyphenol antioxidants. Caffeine enhances mental focus, alertness, and physical performance. Contains magnesium and niacin (B3)."
  },
  {
    id: "hc2", name: "Long Black", description: "Double espresso over hot water", price: 189,
    category: "hot-coffee", categoryLabel: "Hot Coffee", categorySectionTitle: "Morning Rituals",
    ingredients: ["Double shot espresso", "Hot filtered water", "Arabica beans"],
    calories: 10,
    healthAdvantages: "Low calorie with full coffee antioxidant benefits. Studies link regular coffee consumption to reduced risk of Type 2 diabetes and Parkinson's disease. Boosts metabolic rate by 3-11%."
  },
  {
    id: "hc3", name: "Cappuccino", description: "Espresso, steamed milk, velvety foam", price: 239,
    category: "hot-coffee", categoryLabel: "Hot Coffee", categorySectionTitle: "Morning Rituals",
    ingredients: ["Single shot espresso", "Steamed whole milk", "Velvety milk foam", "Optional cocoa dust"],
    calories: 120,
    healthAdvantages: "Balanced caffeine boost with calcium from steamed milk. Milk foam provides protein for satiety. Coffee polyphenols support liver health and cognitive function."
  },
  {
    id: "hc4", name: "Latte", description: "Smooth espresso with silky steamed milk", price: 239,
    category: "hot-coffee", categoryLabel: "Hot Coffee", categorySectionTitle: "Morning Rituals",
    ingredients: ["Single shot espresso", "Silky steamed milk", "Thin layer of micro-foam"],
    calories: 150,
    healthAdvantages: "Provides around 30% daily calcium needs from milk. Gentle caffeine release due to higher milk ratio. Supports bone health while delivering antioxidant benefits of espresso."
  },
  {
    id: "hc5", name: "Flat White", description: "Ristretto shots in micro-foamed milk", price: 239,
    category: "hot-coffee", categoryLabel: "Hot Coffee", categorySectionTitle: "Morning Rituals",
    ingredients: ["Double ristretto shots", "Micro-foamed whole milk", "Velvety texture"],
    calories: 140,
    healthAdvantages: "Ristretto extraction captures the sweetest, most concentrated coffee flavors with less bitterness. Rich in chlorogenic acid, a potent antioxidant. Milk provides calcium and Vitamin D."
  },
  {
    id: "hc6", name: "Cortado", description: "Equal parts espresso and warm milk", price: 209,
    category: "hot-coffee", categoryLabel: "Hot Coffee", categorySectionTitle: "Morning Rituals",
    ingredients: ["Single shot espresso", "Equal part warm steamed milk"],
    calories: 70,
    healthAdvantages: "Lower calorie option with balanced flavor. Milk reduces coffee acidity, making it gentler on the stomach. Provides a quick, focused caffeine boost with protein from milk."
  },
  {
    id: "hc7", name: "Mocha", description: "Espresso, dark chocolate, steamed milk", price: 249,
    category: "hot-coffee", categoryLabel: "Hot Coffee", categorySectionTitle: "Morning Rituals",
    ingredients: ["Single shot espresso", "Dark chocolate sauce", "Steamed milk", "Whipped cream", "Cocoa dust"],
    calories: 280,
    healthAdvantages: "Dark chocolate contains flavonoids that improve blood flow and lower blood pressure. Combined with espresso antioxidants for a powerful polyphenol boost. Theobromine in chocolate elevates mood."
  },

  // ═══════════ ICED COFFEE - Chill Sessions ═══════════
  {
    id: "ic1", name: "Cold Brew", description: "24-hour slow-steeped cold brew", price: 249,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Coarsely ground Arabica beans", "Filtered cold water", "24-hour steep", "Ice"],
    calories: 10,
    healthAdvantages: "Cold brew is 67% less acidic than hot coffee, making it easier on the stomach. Higher caffeine concentration for sustained energy. Rich in chlorogenic acid which may reduce risk of heart disease."
  },
  {
    id: "ic2", name: "Cold Brew with Rum Barrel", description: "24-hour slow-steeped cold brew", price: 329,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Rum barrel-aged coffee beans", "Filtered cold water", "24-hour steep", "Ice", "Vanilla notes"],
    calories: 15,
    healthAdvantages: "Barrel aging adds complex flavor without added sugar. Cold brew extraction retains beneficial antioxidants. Low calorie yet deeply flavorful and satisfying."
  },
  {
    id: "ic3", name: "Cold Brew with Whiskey Barrel", description: "24-hour slow-steeped cold brew", price: 329,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Whiskey barrel-aged coffee beans", "Filtered cold water", "24-hour steep", "Ice", "Oak notes"],
    calories: 15,
    healthAdvantages: "Non-alcoholic barrel infusion provides rich depth. Cold brewing preserves heat-sensitive beneficial compounds. Smooth flavor profile encourages sipping without added sweeteners."
  },
  {
    id: "ic4", name: "Cold Brew Tonic / Ginger Ale", description: "Cold brew over effervescent tonic or ginger ale", price: 329,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Cold brew concentrate", "Premium tonic water or ginger ale", "Fresh citrus peel", "Ice"],
    calories: 80,
    healthAdvantages: "Ginger ale variant adds ginger's digestive benefits. The carbonation aids in nutrient absorption. A refreshing low-sugar alternative to traditional iced coffee drinks."
  },
  {
    id: "ic5", name: "Limelight", description: "Cold brew, lime, mint shrub & soda - house signature", price: 329,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Cold brew coffee", "Fresh lime juice", "Mint shrub syrup", "Soda water", "Fresh mint leaves"],
    calories: 65,
    healthAdvantages: "Mint aids digestion and freshens breath. Lime provides Vitamin C and citric acid for kidney health. The combination of caffeine and citrus creates a refreshing energy boost."
  },
  {
    id: "ic6", name: "Vietnamese Coffee", description: "Strong drip coffee, condensed milk over ice", price: 299,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Vietnamese-style strong drip coffee", "Sweetened condensed milk", "Ice", "Robusta-Arabica blend"],
    calories: 220,
    healthAdvantages: "Robusta beans contain nearly double the caffeine of Arabica for sustained alertness. Condensed milk provides calcium and energy. Traditional preparation preserves coffee's natural oils and antioxidants."
  },
  {
    id: "ic7", name: "Espresso Tonic / Ginger Ale", description: "Bright espresso shot over tonic or ginger ale", price: 299,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Double espresso shot", "Premium tonic water or ginger ale", "Citrus garnish", "Ice"],
    calories: 60,
    healthAdvantages: "Low-calorie refreshing option with full espresso antioxidant benefits. Quinine in tonic has mild anti-inflammatory properties. Ginger variant supports digestion."
  },
  {
    id: "ic8", name: "Iced Americano", description: "Double espresso over ice and cold water", price: 209,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Double shot espresso", "Cold filtered water", "Ice"],
    calories: 15,
    healthAdvantages: "Ultra-low calorie with maximum antioxidant delivery. Cold water preserves the delicate flavor compounds. An efficient way to get caffeine's cognitive and metabolic benefits."
  },
  {
    id: "ic9", name: "Affogato", description: "Vanilla Ice-cream drowned in hot espresso", price: 249,
    category: "iced-coffee", categoryLabel: "Iced Coffee", categorySectionTitle: "Chill Sessions",
    ingredients: ["Premium vanilla ice cream", "Hot single shot espresso", "Cocoa nibs garnish"],
    calories: 250,
    healthAdvantages: "Calcium-rich from ice cream. The thermal contrast of hot espresso on cold ice cream creates a unique sensory experience that can elevate mood. Coffee antioxidants offset indulgence."
  },

  // ═══════════ MANUAL BREWS - The Craft Bar ═══════════
  {
    id: "mb1", name: "French Press", description: "Full immersion brew, bold and rich", price: 199,
    category: "manual-brews", categoryLabel: "Manual Brews", categorySectionTitle: "The Craft Bar",
    ingredients: ["Coarsely ground specialty beans", "Filtered hot water (96°C)", "4-minute immersion", "Metal mesh filter"],
    calories: 5,
    healthAdvantages: "French press retains cafestol and kahweol — coffee oils with anti-inflammatory properties. Full immersion extracts maximum antioxidants. No paper filter means all beneficial oils pass through."
  },
  {
    id: "mb2", name: "V60 Pour Over", description: "Precision pour, clean and bright", price: 199,
    category: "manual-brews", categoryLabel: "Manual Brews", categorySectionTitle: "The Craft Bar",
    ingredients: ["Medium-ground specialty beans", "Filtered water (92-96°C)", "Paper filter", "Precise pour technique"],
    calories: 5,
    healthAdvantages: "Paper filtration removes cafestol, producing a cleaner cup that's better for cholesterol levels. Precise extraction captures delicate flavor notes and chlorogenic acids. Ultra-low calorie."
  },
  {
    id: "mb3", name: "Aeropress", description: "Pressure-brewed, concentrated and smooth", price: 199,
    category: "manual-brews", categoryLabel: "Manual Brews", categorySectionTitle: "The Craft Bar",
    ingredients: ["Finely ground specialty beans", "Filtered water (85°C)", "Pressure extraction", "Micro-filter"],
    calories: 5,
    healthAdvantages: "Lower temperature extraction reduces bitterness and acidity. Pressure brewing concentrates flavor and antioxidants. Extremely smooth on the stomach. Rich in beneficial chlorogenic acids."
  },

  // ═══════════ FRAPPES - Frozen Stories ═══════════
  {
    id: "f1", name: "Classic Frappe", description: "House-blended coffee frappe, perfectly balanced", price: 269,
    category: "frappes", categoryLabel: "Frappes", categorySectionTitle: "Frozen Stories",
    ingredients: ["Espresso", "Whole milk", "Ice", "House syrup", "Whipped cream"],
    calories: 310,
    healthAdvantages: "Provides sustained caffeine energy. Milk adds calcium and Vitamin D. A balanced indulgence that satisfies sweet cravings while delivering coffee's cognitive benefits."
  },
  {
    id: "f2", name: "Hazel Frappe", description: "Hazelnut-kissed blended coffee", price: 319,
    category: "frappes", categoryLabel: "Frappes", categorySectionTitle: "Frozen Stories",
    ingredients: ["Espresso", "Hazelnut syrup", "Whole milk", "Ice", "Hazelnut crumble", "Whipped cream"],
    calories: 350,
    healthAdvantages: "Hazelnuts are rich in Vitamin E and healthy fats that protect cell membranes. Contains proanthocyanidins supporting heart health. Espresso adds cognitive-boosting antioxidants."
  },
  {
    id: "f3", name: "Caramel Frappe", description: "Salted caramel blended with cold brew", price: 319,
    category: "frappes", categoryLabel: "Frappes", categorySectionTitle: "Frozen Stories",
    ingredients: ["Cold brew coffee", "Salted caramel sauce", "Whole milk", "Ice", "Sea salt flakes", "Whipped cream"],
    calories: 370,
    healthAdvantages: "Cold brew's low acidity is gentler on digestion. Sea salt provides trace minerals. A satisfying treat that combines caffeine's metabolic boost with the pleasure of caramel."
  },
  {
    id: "f4", name: "Mocha Frappe", description: "Dark chocolate meets blended espresso", price: 319,
    category: "frappes", categoryLabel: "Frappes", categorySectionTitle: "Frozen Stories",
    ingredients: ["Double espresso", "Dark chocolate sauce", "Whole milk", "Ice", "Cocoa powder", "Whipped cream"],
    calories: 380,
    healthAdvantages: "Dark chocolate flavonoids improve cardiovascular health and blood flow to the brain. Combined with espresso for a double antioxidant effect. Theobromine provides gentle, sustained energy."
  },
  {
    id: "f5", name: "Tall & Dark", description: "Double shot, dark cocoa, smoky frappe - no frills", price: 329,
    category: "frappes", categoryLabel: "Frappes", categorySectionTitle: "Frozen Stories",
    ingredients: ["Double shot espresso", "Dutch-process dark cocoa", "Whole milk", "Ice", "Smoked vanilla"],
    calories: 290,
    healthAdvantages: "Dutch-process cocoa retains high levels of flavonoids. Double espresso provides robust antioxidant protection. Lower sugar than standard frappes for a more intense, health-conscious choice."
  },
  {
    id: "f6", name: "Coffee Shakes", description: "Thick, creamy, shake-style cold coffee", price: 329,
    category: "frappes", categoryLabel: "Frappes", categorySectionTitle: "Frozen Stories",
    ingredients: ["Espresso", "Vanilla ice cream", "Whole milk", "Ice", "Chocolate shavings"],
    calories: 420,
    healthAdvantages: "Rich in calcium from ice cream and milk. Provides sustained energy from caffeine and natural dairy fats. A satisfying post-meal treat delivering protein and antioxidants."
  },

  // ═══════════ HOT CHOCOLATE - Dark Magic ═══════════
  {
    id: "hch1", name: "Classic Hot Chocolate", description: "Couverture chocolate, steamed milk", price: 239,
    category: "hot-chocolate", categoryLabel: "Hot Chocolate", categorySectionTitle: "Dark Magic",
    ingredients: ["Couverture dark chocolate (70%)", "Steamed whole milk", "Raw cane sugar", "Vanilla bean"],
    calories: 310,
    healthAdvantages: "Couverture chocolate contains high cocoa content rich in flavonoids that improve blood flow and lower blood pressure. Theobromine elevates mood. Milk adds calcium and Vitamin D for bone health."
  },
  {
    id: "hch2", name: "Hazel Hot Chocolate", description: "Hazelnut praline folded into dark chocolate", price: 289,
    category: "hot-chocolate", categoryLabel: "Hot Chocolate", categorySectionTitle: "Dark Magic",
    ingredients: ["Dark chocolate", "Hazelnut praline paste", "Steamed milk", "Toasted hazelnuts", "Vanilla"],
    calories: 380,
    healthAdvantages: "Hazelnuts provide Vitamin E, folate, and heart-healthy oleic acid. Dark chocolate flavonoids support cognitive function. A warming, nutrient-dense comfort drink."
  },
  {
    id: "hch3", name: "Caramel Hot Chocolate", description: "Salted caramel drizzle over milk chocolate", price: 289,
    category: "hot-chocolate", categoryLabel: "Hot Chocolate", categorySectionTitle: "Dark Magic",
    ingredients: ["Milk chocolate", "Salted caramel sauce", "Steamed milk", "Sea salt", "Whipped cream"],
    calories: 390,
    healthAdvantages: "Milk chocolate provides a gentler dose of cocoa flavonoids with added calcium from milk solids. Sea salt provides essential trace minerals including iodine and magnesium."
  },
  {
    id: "hch4", name: "Cinnamon Hot Chocolate", description: "Spiced dark chocolate with cassia bark warmth", price: 289,
    category: "hot-chocolate", categoryLabel: "Hot Chocolate", categorySectionTitle: "Dark Magic",
    ingredients: ["Dark chocolate", "Cassia cinnamon bark", "Steamed milk", "Star anise", "Nutmeg"],
    calories: 320,
    healthAdvantages: "Cinnamon is proven to lower blood sugar levels and improve insulin sensitivity. Combined with dark chocolate antioxidants, it supports metabolic health. Warming spices aid circulation and digestion."
  },

  // ═══════════ ICED LATTE - Silk & Ice ═══════════
  {
    id: "il1", name: "Classic Iced Latte", description: "Double espresso, cold milk, ice", price: 249,
    category: "iced-latte", categoryLabel: "Iced Latte", categorySectionTitle: "Silk & Ice",
    ingredients: ["Double espresso", "Cold whole milk", "Ice"],
    calories: 130,
    healthAdvantages: "Low-calorie with full espresso antioxidant benefits. Milk provides calcium, Vitamin D, and protein. A clean, refreshing way to get caffeine's cognitive and metabolic benefits."
  },
  {
    id: "il2", name: "Vanilla Iced Latte", description: "Bourbon vanilla with espresso over ice", price: 309,
    category: "iced-latte", categoryLabel: "Iced Latte", categorySectionTitle: "Silk & Ice",
    ingredients: ["Double espresso", "Bourbon vanilla syrup", "Cold whole milk", "Ice"],
    calories: 180,
    healthAdvantages: "Bourbon vanilla contains vanillin, an antioxidant with anti-inflammatory properties. Milk adds calcium and protein. Espresso provides cognitive-boosting chlorogenic acids."
  },
  {
    id: "il3", name: "Mocha Iced Latte", description: "Dark chocolate, espresso, cold milk", price: 309,
    category: "iced-latte", categoryLabel: "Iced Latte", categorySectionTitle: "Silk & Ice",
    ingredients: ["Double espresso", "Dark chocolate sauce", "Cold whole milk", "Ice", "Cocoa powder"],
    calories: 240,
    healthAdvantages: "Dual antioxidant source from espresso and dark chocolate. Cocoa flavonoids support heart health and cognitive function. Milk provides a complete protein source with essential amino acids."
  },
  {
    id: "il4", name: "Caramel Iced Latte", description: "House caramel, double shot, whole milk", price: 309,
    category: "iced-latte", categoryLabel: "Iced Latte", categorySectionTitle: "Silk & Ice",
    ingredients: ["Double espresso", "House-made caramel syrup", "Cold whole milk", "Ice", "Caramel drizzle"],
    calories: 230,
    healthAdvantages: "House-made caramel avoids artificial additives found in commercial syrups. Espresso antioxidants support liver health. Milk provides sustained energy from protein and natural sugars."
  },
  {
    id: "il5", name: "Hazel Iced Latte", description: "Hazelnut butter-washed espresso over ice", price: 309,
    category: "iced-latte", categoryLabel: "Iced Latte", categorySectionTitle: "Silk & Ice",
    ingredients: ["Double espresso", "Hazelnut butter wash", "Cold whole milk", "Ice", "Hazelnut crumble"],
    calories: 220,
    healthAdvantages: "Hazelnut butter provides healthy monounsaturated fats and Vitamin E. The fat-washing technique adds depth without excessive sugar. Rich in antioxidants from both coffee and nuts."
  },
];

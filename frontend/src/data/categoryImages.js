const categoryImages = {
  juices: {
    url: "https://images.unsplash.com/photo-1583577612013-4fecf7bf8f13?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Fresh pressed juices in colorful glasses",
  },
  shakes: {
    url: "https://images.unsplash.com/photo-1759524323778-436094781e5b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Creamy milkshake in a tall glass",
  },
  smoothies: {
    url: "https://images.unsplash.com/photo-1642339800099-921df1a0a958?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Berry smoothie bowl with granola",
  },
  "hot-coffee": {
    url: "https://images.unsplash.com/photo-1657759558192-af52564d6f6c?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Latte art cappuccino in elegant cup",
  },
  "iced-coffee": {
    url: "https://images.unsplash.com/photo-1570987482306-54f98143eaaa?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Iced cold brew coffee",
  },
  "manual-brews": {
    url: "https://images.unsplash.com/photo-1559648617-374af4ae6c2b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Pour over coffee V60 brewing",
  },
  frappes: {
    url: "https://images.unsplash.com/photo-1586199048419-ed127d3a83da?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Coffee frappe with whipped cream",
  },
  "hot-chocolate": {
    url: "https://images.unsplash.com/photo-1768050204609-7fb22f496044?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Hot chocolate cups with whipped cream",
  },
  "iced-latte": {
    url: "https://images.unsplash.com/photo-1641659736749-8bbae305e475?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Iced latte in glass",
  },
  salads: {
    url: "https://images.unsplash.com/photo-1753791320863-bda47c67cd00?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Gourmet fresh salad plate with burrata",
  },
  breads: {
    url: "https://images.unsplash.com/photo-1767065886626-0f5125f6a923?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Artisan sourdough bread",
  },
  continental: {
    url: "https://images.unsplash.com/photo-1572833037501-28a060aa4fc2?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Gourmet bruschetta appetizer",
  },
  pasta: {
    url: "https://images.unsplash.com/photo-1768668053140-f589ed4bef31?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Fettuccine alfredo pasta",
  },
  pizza: {
    url: "https://images.unsplash.com/photo-1572299656126-f4c7862cd999?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Wood fire pizza on board",
  },
  "rice-bowls": {
    url: "https://images.unsplash.com/photo-1666819691822-29a09f0992e5?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Healthy grain bowl with vegetables",
  },
  ceviche: {
    url: "https://images.unsplash.com/photo-1761314036542-6570ef45dbb3?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Peruvian ceviche with citrus",
  },
  sushi: {
    url: "https://images.unsplash.com/photo-1676037150304-e4c4a1d585f7?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Sushi maki rolls platter",
  },
  "dim-sum": {
    url: "https://images.unsplash.com/photo-1495899686424-be6ded54191a?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Dim sum dumplings in steamer basket",
  },
  bao: {
    url: "https://images.unsplash.com/photo-1749016749585-231e52de7151?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Steamed fluffy bao buns",
  },
  "small-plates": {
    url: "https://images.unsplash.com/photo-1575262599410-837a72005862?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Edamame appetizer",
  },
  "large-plates": {
    url: "https://images.unsplash.com/photo-1631060229026-8aceed1362c6?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Korean ramen noodle bowl",
  },
  curries: {
    url: "https://images.unsplash.com/photo-1576874762348-f74e25831a92?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Thai green curry coconut bowl",
  },
  staples: {
    url: "https://images.unsplash.com/photo-1769690507359-98ad7820b1bb?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Stir fried noodles",
  },
  desserts: {
    url: "https://images.unsplash.com/photo-1654692995371-c9baf9d72059?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=800",
    alt: "Elegant dessert with berries and cream",
  },
};

export default categoryImages;

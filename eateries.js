/*
  eateries.js - the data behind the Find Eats page.
  Add a new spot by copying one line and editing it.
  lat/lng are city/neighborhood-level estimates. For exact "distance away"
  numbers, right-click the spot in Google Maps and paste its real coordinates.
*/
const EATERIES = [
  // name, cuisine, city, lat, lng, tip, url
  ["Camellia Rd Tea Bar", "Boba", "San Diego, CA", 32.8328, -117.1713, "Fresh, chewy boba. A bit pricey, so worth it.", "https://www.camelliard.com/"],
  ["Snow/Mini Monster", "Boba", "San Diego, CA", 32.7157, -117.1611, "Try the Sunset Strawberry Lemonade or Thai Tea w/ Boba.", "https://www.minimonstercafe.com"],
  ["Boba Guys", "Boba", "San Francisco, CA", 37.7749, -122.4194, "Strawberry Matcha Latte is their most popular drink.", "https://www.bobaguys.com/"],

  ["Menya Ultra Ramen", "Ramen", "San Diego, CA", 32.8328, -117.1713, "Negi Miso Ramen. Expect a line, it moves fast.", "https://menya-ultra.com"],
  ["Ajisen Ramen", "Ramen", "San Jose, CA", 37.3382, -121.8863, "Get the ABC (Ajisen Best Combo) Ramen.", "http://www.ajisencalifornia.com"],
  ["Marufuku Ramen SF", "Ramen", "San Francisco, CA", 37.7850, -122.4300, "Hakata Tonkotsu DX Ramen. Super flavorful.", "https://www.marufukuramen.com"],
  ["Nishiki Ramen", "Ramen", "San Diego, CA", 32.8328, -117.1513, "Smoke Black Bomb Ramen. Good price and portions.", "https://nishikiramen.com"],
  ["JINYA Ramen Bar", "Ramen", "Dallas, TX", 32.7767, -96.7970, "Dine-in, takeout, and delivery available.", "https://jinya-ramenbar.com/"],

  ["Poke Origin", "Poke", "San Francisco, CA", 37.7530, -122.4950, "20+ options, great quality, affordable.", "https://www.thepokeorigin.com"],
  ["Hawaiian Fresh Seafood", "Poke", "San Diego, CA", 32.9150, -117.1450, "Proteins come pre-tossed in sauce. Best poke in SD.", "https://www.hawaiianfreshseafood.com"],
  ["Poke Express", "Poke", "Las Vegas, NV", 36.1699, -115.1398, "Lots of options and great customer service.", "https://www.pokeexpress.net/"],

  ["U-Dessert Story", "Dessert", "San Francisco, CA", 37.7749, -122.4194, "Bingsoo and the fondue with bread.", "http://www.udessertstorysf.com"],
  ["Meet Fresh", "Dessert", "San Jose, CA", 37.3382, -121.8863, "Q Mochi Shaved Ice. The wait can be long.", "https://www.meetfresh.us"],
  ["Somi Somi", "Dessert", "Pleasanton, CA", 37.6624, -121.8747, "Upside-down taiyaki and the soft serve.", "https://www.somisomi.com"],
  ["Snoh Iced Shavery", "Dessert", "Phoenix, AZ", 33.4484, -112.0740, "Thai Tea snow ice with lots of toppings.", "https://www.snohice.com"],

  ["Kitchen Story", "Brunch", "San Francisco, CA", 37.7749, -122.4194, "Ribeye Omurice. Worth the wait.", "http://www.kitchenstorysf.com"],
  ["Squat and Gobble", "Brunch", "San Francisco, CA", 37.7410, -122.4660, "Triple Gobble. Easy to reach by metro or bus.", "http://squatandgobble.com"],
  ["Ellen's", "Brunch", "Dallas, TX", 32.7767, -96.7970, "Biscuits and gravy, or the Big Ol' Breakfast.", "https://www.gritsrule.com"],
  ["Blue Box Bagels and Brew", "Brunch", "San Diego, CA", 32.9150, -117.1450, "Golden Scramble. Great place to get work done.", "https://www.blueboxbagelsandbrew.com"],

  ["Philz Coffee", "Coffee", "San Francisco, CA", 37.7749, -122.4194, "Mint Mojito. Fast service.", "https://www.philzcoffee.com"],
  ["Antigua Coffee", "Coffee", "San Francisco, CA", 37.7420, -122.4800, "Iced Vanilla Latte. Good study spot.", "https://www.antiguacoffeeco.com"],

  ["Oscar's Mexican Seafood", "Mexican", "San Diego, CA", 32.7970, -117.2550, "Smoked Fish Tacos. Pricey but good portions.", "http://www.oscarsmexicanseafood.com"],
  ["The Taco Spot", "Mexican", "Hollywood, FL", 26.0112, -80.1495, "Beachside tacos and phenomenal drinks.", "https://tacospothollywood.com"],

  ["Lou Malnati's Pizzeria", "Italian", "Chicago, IL", 41.8781, -87.6298, "The Malnati Chicago Classic deep dish.", "https://www.loumalnatis.com"],
  ["Giovanni", "Italian", "Paris, France", 48.8566, 2.3522, "Spaghetti Carbonara and the pizzas.", "https://www.tripadvisor.com/Restaurant_Review-g187147-d1326443-Reviews-Giovanni-Paris_Ile_de_France.html"],
  ["Terrazza Dei Nobili", "Italian", "Venice, Italy", 45.4408, 12.3155, "Squid Ink Spaghetti. Sit outside for the views.", "https://www.tripadvisor.com/Restaurant_Review-g187870-d3135967-Reviews-Ristorante_Terrazza_Dei_Nobili-Venice_Veneto.html"],

  ["Fuller's Ale and Pie House", "British", "London, UK", 51.5074, -0.1278, "Handcrafted pies and mini pies.", "https://www.fullers.co.uk/pubs/fullers-kitchen/ale-and-pie"],

  ["Marugame Udon", "Japanese", "San Francisco, CA", 37.7749, -122.4194, "Tonkotsu Udon or Nikutama Udon.", "https://www.marugameudon.com"],

  ["Lou's Sandwiches", "Sandwiches", "San Francisco, CA", 37.7749, -122.4194, "The Italian Special. Lots of options.", "http://www.louscafesf.com"],
  ["Golden Island Cafe", "Dessert", "San Francisco, CA", 37.7540, -122.4890, "Mango Sago. A classic hangout spot.", "https://goldenislandcafetogo.com"]
].map(([name, cuisine, city, lat, lng, tip, url]) => ({ name, cuisine, city, lat, lng, tip, url }));
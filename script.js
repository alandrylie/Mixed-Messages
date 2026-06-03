/*Array Containing the base of the Coffees */

const base = ["An iced, half-caf organic goat-milk macchiato",
"A deconstructed matcha espresso blend",
"A lukewarm, nitro-infused white chocolate cold brew",
"A single-origin Ethiopian espresso shot",
"A double-ristretto oat milk flat white",
"A ceremonial-grade blue spirulina latte",
"A house-blend drip coffee mimicking forest floor notes",
"A reverse-poured macadamia nut cortado",
"A cold-pressed cascara cherry tea latte",
"A molecular-gastronomy coffee sphere floating in coconut milk",
"An ultra-dark roast robusta pour-over",
"A freeze-distilled sweet cream cappuccino",
"A pesticide-free dandelion root herbal coffee substitute",
"A triple-shot blonde espresso Americano",
"A pink pitaya-infused white mocha foam latte"];

/*Array Containing the add-ons of the Coffees */

const addOns = ["infused with artisanal, small-batch lavender syrup",
"filtered through activated volcanic charcoal",
"topped with sustainably sourced, edible 24-karat gold dust",
"sweetened with ethically harvested agave nectar from a single farm",
"mixed with a teaspoon of grass-fed pasture butter",
"layered with a thick blanket of salted caramel cold foam",
"enhanced with adaptogenic mushroom powder for mental clarity",
"spritzed with a mist of organic orange blossom water",
"containing exactly three drops of CBD-infused vanilla extract",
"rimmed with a Himalayan pink salt and raw cacao crust",
"stirred with a single cinnamon stick imported from Madagascar",
"floating a home-made marshmallow shaped like a cloud",
"dusted with cardamon pods ground by hand this morning"];

/*Array Containing the serving methods of the Coffees */

const servingMethods = ["served in a chilled mason jar with a reusable bamboo straw.",
"delivered via autonomous drone directly to your seat.",
"hand-poured by a silent barista who strictly refuses to make eye contact.",
"presented in an upcycled ceramic cup made from local river clay.",
"decanted at your table into a laboratory-grade beaker.",
"handed to you in a compostable cup that dissolves if you do not drink it in five minutes.",
"served over a single, perfectly clear, hand-carved ice sphere.",
"poured directly into a hollowed-out, organic sourdough bread bowl.",
"accompanied by a card detailing the exact astrological chart of the coffee bean harvest.",
"set down on a vintage velvet coaster while soft jazz plays from a hidden speaker.",
"served inside a hollowed-out avocado shell to reduce waste.",
"brought to you on a reclaimed wood tray alongside a tiny succulent you cannot keep."];

const generateCoffee = () => {
    const randomBase = base[Math.floor(Math.random() * base.length)];
    const randomAddOn = addOns[Math.floor(Math.random() * addOns.length)];
    const randomServingMethod = servingMethods[Math.floor(Math.random() * servingMethods.length)];

    console.log(`Your order is ${randomBase}  ${randomAddOn}  ${randomServingMethod}`)};

generateCoffee();
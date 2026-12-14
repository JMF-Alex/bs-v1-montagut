# Corner Cafe

Single-page website for a neighbourhood cafe, built with Vue 3 and Bootstrap 5. It shows the menu, opening hours and location.

Exercise BS-V1 (Bootstrap + Vue.js, easy level).

## Features

- Fixed responsive navbar with links to each section
- Image carousel with three slides
- Menu cards generated with `v-for` from an array, with "New" and "Vegan" badges (`v-if`)
- Responsive grid: 1 product per row on mobile, 2 on tablet, 3 on desktop and 4 on wide screens
- Menu split into Drinks, Sweets and Savory with `nav-tabs`
- Prices formatted in euros with `Intl.NumberFormat`
- Opening hours table (`table-striped`)
- Contact section with address and an embedded OpenStreetMap

## Requirements

- Node.js (LTS)
- [pnpm](https://pnpm.io)

## Install and run

```bash
pnpm install
pnpm dev
```

Production build:

```bash
pnpm build
pnpm preview
```

## Project structure

```
src/
  main.js              Imports Bootstrap CSS + JS bundle and mounts the app
  App.vue              Assembles all sections
  data/products.js     Static array with the menu products
  assets/              Carousel and product images
  components/
    NavBar.vue         Fixed navbar, links rendered from an array
    Carousel.vue       Bootstrap carousel, slides rendered from an array
    Menu.vue           Responsive grid, loops over the products
    Product.vue        Product card; receives a `product` prop and shows badges
    Schedule.vue       Opening hours table
    Contact.vue        Address, phone, email and map iframe
    AppFooter.vue      Footer
```

Data flows down only: `Menu` imports the products and passes each one to `Product` as a prop.

## Credits and declarations

- Photos: [Unsplash](https://unsplash.com), used for the carousel and the products.
- Map: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Address, phone number and email are fictional.
- AI use: the code was created with Claude (Anthropic) and then reviewed by the author.

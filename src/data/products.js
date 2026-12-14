import espresso from '../assets/products/espresso.jpg'
import croissant from '../assets/products/croissant.jpg'
import avocadoToast from '../assets/products/avocado-toast.jpg'
import icedLatte from '../assets/products/iced-latte.jpg'
import cookie from '../assets/products/cookie.jpg'
import sandwich from '../assets/products/sandwich.jpg'
import matcha from '../assets/products/matcha.jpg'
import cake from '../assets/products/cake.jpg'

export const products = [
  { id: 1, name: 'Espresso', category: 'Drinks', description: 'Intense single-origin shot with a thick golden crema.', price: 1.8, image: espresso, isNew: false, isVegan: true },
  { id: 2, name: 'Iced Latte', category: 'Drinks', description: 'Cold espresso poured over milk and ice.', price: 3.5, image: icedLatte, isNew: true, isVegan: false },
  { id: 3, name: 'Oat Matcha Latte', category: 'Drinks', description: 'Ceremonial matcha whisked with creamy oat milk.', price: 4.2, image: matcha, isNew: true, isVegan: true },
  { id: 4, name: 'Butter Croissant', category: 'Sweets', description: 'Baked every morning, flaky outside and soft inside.', price: 2.4, image: croissant, isNew: false, isVegan: false },
  { id: 5, name: 'Chocolate Cake', category: 'Sweets', description: 'Three layers of sponge with dark chocolate ganache.', price: 4.9, image: cake, isNew: false, isVegan: false },
  { id: 6, name: 'Choc Chip Cookie', category: 'Sweets', description: 'Crunchy edges, gooey centre and a pinch of sea salt.', price: 2.2, image: cookie, isNew: false, isVegan: true },
  { id: 7, name: 'Avocado Toast', category: 'Savory', description: 'Seeded bread, smashed avocado and a soft-boiled egg.', price: 6.5, image: avocadoToast, isNew: false, isVegan: false },
  { id: 8, name: 'Corn & Cheese Toastie', category: 'Savory', description: 'Grilled sandwich with sweetcorn, cheese and house sauces.', price: 5.8, image: sandwich, isNew: true, isVegan: false },
]

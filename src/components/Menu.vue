<script setup>
import { ref, computed } from 'vue'
import Product from './Product.vue'
import { products } from '../data/products.js'

const categories = ['Drinks', 'Sweets', 'Savory']
const activeCategory = ref(categories[0])
const visibleProducts = computed(() =>
  products.filter((product) => product.category === activeCategory.value),
)
</script>

<template>
  <section id="menu" class="container py-5">
    <h2 class="text-center mb-4">Our Menu</h2>
    <ul class="nav nav-tabs justify-content-center mb-4" role="tablist">
      <li v-for="category in categories" :key="category" class="nav-item" role="presentation">
        <button
          class="nav-link"
          :class="{ active: category === activeCategory }"
          type="button"
          role="tab"
          :aria-selected="category === activeCategory"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </li>
    </ul>
    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4" role="tabpanel">
      <div v-for="product in visibleProducts" :key="product.id" class="col">
        <Product :product="product" />
      </div>
    </div>
  </section>
</template>

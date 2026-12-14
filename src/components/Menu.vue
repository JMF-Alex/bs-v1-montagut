<script setup>
import Product from './Product.vue'
import { products } from '../data/products.js'
</script>

<template>
  <section id="menu" class="container py-5">
    <h2 class="text-center mb-4">Our Menu</h2>
    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
      <div v-for="product in products" :key="product.id" class="col">
        <Product :product="product" />
      </div>
    </div>
  </section>
</template>

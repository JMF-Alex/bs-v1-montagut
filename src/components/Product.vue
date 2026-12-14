<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: { type: Object, required: true },
})

const formatter = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
const price = computed(() => formatter.format(props.product.price))
</script>

<template>
  <div class="card h-100 shadow-sm">
    <img :src="product.image" :alt="product.name" class="card-img-top product-img" />
    <div class="card-body d-flex flex-column">
      <h3 class="card-title h5">
        {{ product.name }}
        <span v-if="product.isNew" class="badge bg-warning text-dark ms-1">New</span>
        <span v-if="product.isVegan" class="badge bg-success ms-1">Vegan</span>
      </h3>
      <p class="card-text text-muted">{{ product.description }}</p>
      <p class="card-text fw-bold fs-5 mt-auto mb-0">{{ price }}</p>
    </div>
  </div>
</template>

<style scoped>
.product-img {
  height: 180px;
  object-fit: cover;
}
</style>

<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-dark text-light py-4 mt-5">
    <div class="container text-center">
      <p class="mb-1 fw-bold">&#9749; Corner Café</p>
      <small>&copy; {{ year }} Corner Café. All rights reserved.</small>
    </div>
  </footer>
</template>

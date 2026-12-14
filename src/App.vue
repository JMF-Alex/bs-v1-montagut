<script setup>
import NavBar from './components/NavBar.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <NavBar />
  <main class="container pt-5 mt-5" id="home">
    <h1>Corner Café</h1>
  </main>
  <AppFooter />
</template>

<style>
html {
  scroll-padding-top: 4rem;
}
</style>

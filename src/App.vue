<script setup>
import NavBar from './components/NavBar.vue'
import Carousel from './components/Carousel.vue'
import Menu from './components/Menu.vue'
import Schedule from './components/Schedule.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <NavBar />
  <main>
    <Carousel />
    <Menu />
    <Schedule />
  </main>
  <AppFooter />
</template>

<style>
html {
  scroll-padding-top: 4rem;
}
</style>

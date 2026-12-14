<script setup>
import NavBar from './components/NavBar.vue'
import Carousel from './components/Carousel.vue'
import Menu from './components/Menu.vue'
import Schedule from './components/Schedule.vue'
import Contact from './components/Contact.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <NavBar />
  <main>
    <Carousel />
    <Menu />
    <Schedule />
    <Contact />
  </main>
  <AppFooter />
</template>

<style>
html {
  scroll-padding-top: 4rem;
}
</style>

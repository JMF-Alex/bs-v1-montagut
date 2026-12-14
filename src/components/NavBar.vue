<script setup>
const links = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Hours', href: '#hours' },
  { label: 'Contact', href: '#contact' },
]
</script>

<template>
  <nav class="navbar navbar-expand-md navbar-dark bg-dark fixed-top">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#home">&#9749; Corner Café</a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto">
          <li v-for="link in links" :key="link.href" class="nav-item">
            <a class="nav-link" :href="link.href">{{ link.label }}</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

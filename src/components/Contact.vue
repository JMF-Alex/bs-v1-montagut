<script setup>
const info = {
  address: 'Carrer de Colón 12, 46004 Valencia, Spain',
  phone: '+34 960 000 000',
  email: 'hello@cornercafe.example',
}
</script>

<template>
  <section id="contact" class="container py-5">
    <h2 class="text-center mb-4">Find Us</h2>
    <div class="row g-4 align-items-center">
      <div class="col-12 col-md-5">
        <address class="fs-5">
          <strong>Corner Café</strong><br />
          {{ info.address }}<br />
          <a :href="`tel:${info.phone.replace(/\s/g, '')}`">{{ info.phone }}</a><br />
          <a :href="`mailto:${info.email}`">{{ info.email }}</a>
        </address>
      </div>
      <div class="col-12 col-md-7">
        <div class="ratio ratio-16x9">
          <iframe
            title="Map showing the location of Corner Café"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-0.3830%2C39.4670%2C-0.3700%2C39.4740&layer=mapnik&marker=39.4705%2C-0.3768"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

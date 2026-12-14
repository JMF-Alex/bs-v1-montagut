<script setup>
const hours = [
  { day: 'Monday', open: '07:30', close: '20:00' },
  { day: 'Tuesday', open: '07:30', close: '20:00' },
  { day: 'Wednesday', open: '07:30', close: '20:00' },
  { day: 'Thursday', open: '07:30', close: '20:00' },
  { day: 'Friday', open: '07:30', close: '22:00' },
  { day: 'Saturday', open: '09:00', close: '22:00' },
  { day: 'Sunday', open: '09:00', close: '15:00' },
]
</script>

<template>
  <section id="hours" class="container py-5">
    <h2 class="text-center mb-4">Opening Hours</h2>
    <div class="table-responsive mx-auto schedule-table">
      <table class="table table-striped">
        <caption class="visually-hidden">Weekly opening hours</caption>
        <thead class="table-dark">
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Opens</th>
            <th scope="col">Closes</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in hours" :key="row.day">
            <th scope="row">{{ row.day }}</th>
            <td>{{ row.open }}</td>
            <td>{{ row.close }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.schedule-table {
  max-width: 600px;
}
</style>

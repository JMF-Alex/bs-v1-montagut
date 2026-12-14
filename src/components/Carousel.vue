<script setup>
import slide1 from '../assets/images/slide-1.jpg'
import slide2 from '../assets/images/slide-2.jpg'
import slide3 from '../assets/images/slide-3.jpg'

const slides = [
  { image: slide1, alt: 'Friends toasting with coffee cups', title: 'Coffee to share', text: 'Freshly roasted beans, brewed every morning.' },
  { image: slide2, alt: 'Latte art on a grey cup', title: 'Made with care', text: 'Every cup is poured by hand by our baristas.' },
  { image: slide3, alt: 'Inside the café', title: 'Your corner of the neighbourhood', text: 'Stay for a chat, a book or some work.' },
]
</script>

<template>
  <section id="home" class="pt-5 mt-3">
    <div id="heroCarousel" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-indicators">
        <button
          v-for="(slide, index) in slides"
          :key="slide.title"
          type="button"
          data-bs-target="#heroCarousel"
          :data-bs-slide-to="index"
          :class="{ active: index === 0 }"
          :aria-current="index === 0 ? 'true' : null"
          :aria-label="`Slide ${index + 1}`"
        ></button>
      </div>
      <div class="carousel-inner">
        <div
          v-for="(slide, index) in slides"
          :key="slide.title"
          class="carousel-item"
          :class="{ active: index === 0 }"
        >
          <img :src="slide.image" :alt="slide.alt" class="d-block w-100 carousel-img" />
          <div class="carousel-caption bg-dark bg-opacity-50 rounded">
            <h2 class="h3">{{ slide.title }}</h2>
            <p class="mb-2">{{ slide.text }}</p>
          </div>
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.carousel-img {
  height: 60vh;
  min-height: 280px;
  max-height: 520px;
  object-fit: cover;
}
</style>

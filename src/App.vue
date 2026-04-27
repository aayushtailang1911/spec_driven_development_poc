<template>
  <div class="app-shell">
    <Navbar />
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  background: radial-gradient(circle at top, #081b3f 0%, #050a19 45%, #03050d 100%);
  color: #f4f7fb;
}
main {
  max-width: 1220px;
  margin: 0 auto;
  padding: 1.5rem 1rem 3rem;
}
</style>

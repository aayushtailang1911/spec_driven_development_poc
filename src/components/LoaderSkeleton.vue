<template>
  <div class="skeleton-grid">
    <div v-for="index in count" :key="index" class="skeleton-card">
      <div class="skeleton-poster"></div>
      <div class="skeleton-line short"></div>
      <div class="skeleton-line"></div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  count: { type: Number, default: 4 },
})
</script>

<style scoped>
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}
.skeleton-card {
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.12);
  border-radius: 16px;
  overflow: hidden;
  padding: 1rem;
}
.skeleton-poster {
  height: 260px;
  background: linear-gradient(90deg, rgba(148,163,184,0.12), rgba(148,163,184,0.22), rgba(148,163,184,0.12));
  animation: pulse 1.3s infinite ease-in-out;
  border-radius: 12px;
}
.skeleton-line {
  height: 14px;
  background: linear-gradient(90deg, rgba(148,163,184,0.12), rgba(148,163,184,0.22), rgba(148,163,184,0.12));
  margin-top: 1rem;
  border-radius: 999px;
  animation: pulse 1.3s infinite ease-in-out;
}
.skeleton-line.short {
  width: 70%;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}
</style>

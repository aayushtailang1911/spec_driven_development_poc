<template>
  <div class="region-filter">
    <h3 class="filter-title">Browse By Region</h3>
    <div class="region-tabs">
      <button
        v-for="region in regions"
        :key="region.value"
        class="region-btn"
        :class="{ active: selectedRegion === region.value }"
        @click="selectRegion(region.value)"
      >
        {{ region.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  selectedRegion: {
    type: String,
    default: 'all',
  },
})

const emit = defineEmits(['update-region'])

const regions = [
  { label: 'All Movies', value: 'all' },
  { label: '🎬 Hollywood', value: 'hollywood' },
  { label: '🎥 Bollywood', value: 'bollywood' },
  { label: '🎨 Anime', value: 'anime' },
]

const selectRegion = (region) => {
  emit('update-region', region)
}
</script>

<style scoped>
.region-filter {
  display: grid;
  gap: 1rem;
  padding: 1.5rem 0;
}

.filter-title {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #7dd3fc;
}

.region-tabs {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.region-btn {
  padding: 0.6rem 1rem;
  background: rgba(56, 189, 248, 0.08);
  color: #bae6fd;
  border: 1px solid rgba(125, 211, 252, 0.25);
  border-radius: 999px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.region-btn:hover {
  background: rgba(56, 189, 248, 0.15);
  border-color: rgba(125, 211, 252, 0.5);
}

.region-btn.active {
  background: rgba(56, 189, 248, 0.3);
  color: #0ea5e9;
  border-color: rgba(14, 165, 233, 0.6);
}

@media (max-width: 640px) {
  .region-filter {
    padding: 1rem 0;
  }
}
</style>

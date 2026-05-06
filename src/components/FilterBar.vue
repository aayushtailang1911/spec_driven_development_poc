<template>
  <div class="filter-bar">
    <div class="filter-section">
      <h3 class="filter-title">Filter</h3>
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

    <div class="filter-section">
      <h3 class="filter-title">By Genre</h3>
      <div class="genres-grid">
        <button
          v-for="genre in props.genres"
          :key="genre.id"
          class="genre-chip"
          :class="{ active: isGenreSelected(genre.id) }"
          @click="toggleGenre(genre.id)"
        >
          {{ genre.name }}
        </button>
      </div>
    </div>

    <div class="filter-actions">
      <button class="btn-apply" @click="applyFilters" :disabled="!hasChanges">
        Apply Filters
      </button>
      <button class="btn-clear" @click="clearAllFilters">
        Clear All
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  genres: {
    type: Array,
    default: () => [],
  },
  selectedGenres: {
    type: Array,
    default: () => [],
  },
  selectedRegion: {
    type: String,
    default: 'all',
  },
})

const emit = defineEmits(['apply-filters', 'clear-filters'])

const regions = [
  { label: 'All Movies', value: 'all' },
  { label: '🎬 Hollywood', value: 'hollywood' },
  { label: '🎥 Bollywood', value: 'bollywood' },
  { label: '🎨 Anime', value: 'anime' },
]

const selectedRegion = ref(props.selectedRegion)
const tempSelectedGenres = ref([...props.selectedGenres])

const isGenreSelected = (genreId) => {
  return tempSelectedGenres.value.includes(genreId)
}

const toggleGenre = (genreId) => {
  const index = tempSelectedGenres.value.indexOf(genreId)
  if (index > -1) {
    tempSelectedGenres.value.splice(index, 1)
  } else {
    tempSelectedGenres.value.push(genreId)
  }
}

const selectRegion = (region) => {
  selectedRegion.value = region
}

const hasChanges = computed(() => {
  return (
    selectedRegion.value !== props.selectedRegion ||
    tempSelectedGenres.value.length !== props.selectedGenres.length ||
    tempSelectedGenres.value.some(g => !props.selectedGenres.includes(g))
  )
})

const applyFilters = () => {
  emit('apply-filters', {
    region: selectedRegion.value,
    genres: tempSelectedGenres.value,
  })
}

const clearAllFilters = () => {
  selectedRegion.value = 'all'
  tempSelectedGenres.value = []
  emit('clear-filters')
}
</script>

<style scoped>
.filter-bar {
  display: grid;
  gap: 1.5rem;
  padding: 1.5rem;
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(148, 163, 184, 0.12);
}

.filter-section {
  display: grid;
  gap: 1rem;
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

.genres-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 0.75rem;
}

.genre-chip {
  padding: 0.6rem 0.9rem;
  background: rgba(148, 163, 184, 0.08);
  color: #cbd5e1;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.genre-chip:hover {
  background: rgba(148, 163, 184, 0.15);
  border-color: rgba(148, 163, 184, 0.4);
}

.genre-chip.active {
  background: rgba(139, 92, 246, 0.3);
  color: #ddd6fe;
  border-color: rgba(139, 92, 246, 0.6);
}

.filter-actions {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}

.btn-apply {
  flex: 1;
  padding: 0.75rem 1.5rem;
  background: rgba(56, 189, 248, 0.2);
  color: #bae6fd;
  border: 1px solid rgba(125, 211, 252, 0.4);
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.95rem;
}

.btn-apply:hover:not(:disabled) {
  background: rgba(56, 189, 248, 0.35);
  border-color: rgba(125, 211, 252, 0.6);
  transform: translateY(-1px);
}

.btn-apply:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-clear {
  flex: 1;
  padding: 0.75rem 1.5rem;
  background: rgba(148, 163, 184, 0.08);
  color: #cbd5e1;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.95rem;
}

.btn-clear:hover {
  background: rgba(148, 163, 184, 0.15);
  border-color: rgba(148, 163, 184, 0.4);
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .filter-bar {
    padding: 1rem;
  }

  .genres-grid {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }

  .filter-actions {
    flex-direction: column;
  }

  .btn-apply,
  .btn-clear {
    width: 100%;
  }
}
</style>

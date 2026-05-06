<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-overlay" @click="closeModal">
      <div class="modal-container" @click.stop>
        <button class="close-btn" @click="closeModal" aria-label="Close trailer">
          ✕
        </button>
        <div class="video-wrapper">
          <iframe
            v-if="videoKey"
            :src="`https://www.youtube.com/embed/${videoKey}?autoplay=1`"
            title="Movie Trailer"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            class="video-iframe"
          ></iframe>
          <div v-else class="video-error">
            <p>Trailer not available</p>
          </div>
        </div>
        <div v-if="videoName" class="video-title">{{ videoName }}</div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  videoKey: {
    type: String,
    default: null,
  },
  videoName: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['close'])

const closeModal = () => {
  emit('close')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-container {
  position: relative;
  width: 100%;
  max-width: 900px;
  background: #0f172a;
  border-radius: 16px;
  border: 1px solid rgba(148, 163, 184, 0.12);
  overflow: hidden;
}

.close-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  background: rgba(0, 0, 0, 0.6);
  color: #f8fafc;
  border: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.9);
  transform: scale(1.1);
}

.video-wrapper {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%;
  background: #000;
}

.video-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.video-error {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1e293b;
  color: #94a3b8;
  font-size: 1.1rem;
}

.video-title {
  padding: 1rem;
  color: #cbd5e1;
  font-size: 0.95rem;
  border-top: 1px solid rgba(148, 163, 184, 0.12);
}

@media (max-width: 640px) {
  .modal-overlay {
    padding: 0.5rem;
  }

  .modal-container {
    border-radius: 8px;
  }

  .close-btn {
    width: 40px;
    height: 40px;
    font-size: 1.25rem;
  }
}
</style>

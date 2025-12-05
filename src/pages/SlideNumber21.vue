<template>
  <div class="slide-base slide-even full-center">
    <h1 class="slide-title fade-down">¿Preguntas?</h1>

    <p class="slide-hint fade-down delay-3">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.full-center {
  display: flex;
  flex-direction: column;
  justify-content: center; /* Centrado vertical */
  align-items: center; /* Centrado horizontal */
  height: 100vh; /* Garantiza altura completa */
}

.questions-box {
  margin-top: 2.5rem;
  padding: 2rem 3rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(4px);
  color: white;
  text-align: center;
  font-size: 1.4rem;
  line-height: 2.2rem;
  animation: float 6s ease-in-out infinite;
}
</style>

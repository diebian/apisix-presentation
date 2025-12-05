<template>
  <div class="vue-spa">
    <div class="center-box">
      <h1>APISIX</h1>
      <p class="subtitle">El API Gateway moderno para sistemas distribuidos</p>
      <p class="hint">Presiona → para continuar</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight') {
    void router.push('/slide-1');
  }
};

onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>

<style scoped>
.vue-spa {
  height: 100vh;
  width: 100%;
  background: linear-gradient(#42b883, #35495e);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  margin: 0;
  overflow: hidden;
}

.center-box {
  text-align: center;
  color: #fff;
  animation: fade-in 1.2s ease both;
}

h1 {
  font-size: 4rem;
  text-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
}

.subtitle {
  font-size: 1.3rem;
  opacity: 0.85;
  margin-top: 20px;
}

.hint {
  margin-top: 40px;
  font-size: 1rem;
  opacity: 0.7;
}

@keyframes fade-in {
  0% {
    opacity: 0;
    transform: translateY(40px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

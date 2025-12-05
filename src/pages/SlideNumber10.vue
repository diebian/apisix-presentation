<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title fade-down">Rate Limiting Avanzado en APISIX</h1>

    <p class="slide-sub fade-down delay-1">
      limit-req • limit-count • bursting • protección dinámica
    </p>

    <!-- Tarjetas principales -->
    <div class="limiter-grid fade-up delay-2">
      <!-- limit-req -->
      <div class="limiter-card pulse">
        <div class="icon">⚡</div>
        <h2>limit-req</h2>
        <p>Controla la tasa <em>(requests/segundo)</em> con algoritmo token bucket.</p>
        <pre><code>
limit-req:
  rate: 20
  burst: 10
  rejected_code: 503
        </code></pre>
      </div>

      <!-- limit-count -->
      <div class="limiter-card pulse">
        <div class="icon">🔢</div>
        <h2>limit-count</h2>
        <p>Limita un número exacto de peticiones dentro de una ventana fija.</p>
        <pre><code>
limit-count:
  count: 100
  time_window: 60
  rejected_code: 429
        </code></pre>
      </div>

      <!-- bursting -->
      <div class="limiter-card pulse">
        <div class="icon">💥</div>
        <h2>Bursting Inteligente</h2>
        <p>Permite ráfagas cortas sin saturar el backend, manteniendo estabilidad.</p>
        <pre><code>
limit-req:
  rate: 15
  burst: 25
        </code></pre>
      </div>
    </div>

    <!-- Mensaje final -->
    <p class="slide-hint fade-down delay-4">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.limiter-grid {
  margin-top: 2.2rem;
  display: flex;
  gap: 2rem;
}

.limiter-card {
  width: 290px;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.4rem;
  border-radius: 18px;
  backdrop-filter: blur(6px);
  color: #fff;
  text-align: center;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
  transition: transform 0.3s ease;
}
.limiter-card:hover {
  transform: translateY(-8px) scale(1.03);
}

.icon {
  font-size: 3rem;
  margin-bottom: 0.6rem;
  animation: float 2.5s infinite ease-in-out;
}

@keyframes float {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
  100% {
    transform: translateY(0);
  }
}

/* Código */
pre {
  text-align: left;
  margin-top: 0.8rem;
  padding-left: 0.5rem;
  font-size: 0.95rem;
  color: #b7ffcf;
}

/* Animaciones generales */
.fade-up {
  opacity: 0;
  transform: translateY(40px);
  animation: fadeUp 1s ease forwards;
}
.fade-down {
  opacity: 0;
  transform: translateY(-40px);
  animation: fadeDown 1s ease forwards;
}
.delay-1 {
  animation-delay: 0.2s;
}
.delay-2 {
  animation-delay: 0.4s;
}
.delay-3 {
  animation-delay: 0.6s;
}
.delay-4 {
  animation-delay: 0.8s;
}

@keyframes fadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fadeDown {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

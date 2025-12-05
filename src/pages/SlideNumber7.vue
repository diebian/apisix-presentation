<template>
  <div class="slide-base slide-odd">
    <h1 class="slide-title fade-down">APISIX Dashboard</h1>

    <p class="slide-sub fade-down delay-1">
      Panel visual para administrar rutas, upstreams, plugins y certificados de forma centralizada.
    </p>

    <div class="dash-grid">
      <div class="dash-card zoom-in delay-2">
        <h2>📍 Rutas (Routes)</h2>
        <p>Crear, modificar y versionar rutas sin reiniciar el gateway.</p>
      </div>

      <div class="dash-card zoom-in delay-3">
        <h2>🧩 Plugins</h2>
        <p>Activación visual de plugins como JWT, CORS, rate limit, etc.</p>
      </div>

      <div class="dash-card zoom-in delay-4">
        <h2>🌐 Upstreams</h2>
        <p>Balanceo de carga, healthchecks, pesos y fallbacks.</p>
      </div>

      <div class="dash-card zoom-in delay-5">
        <h2>🔐 SSL & Certificados</h2>
        <p>Administración de certificados, SNI, TLS y mTLS.</p>
      </div>

      <div class="dash-card zoom-in delay-6 wide">
        <h2>📊 Estadísticas & Observabilidad</h2>
        <p>Integración directa con Prometheus, Grafana y métricas internas.</p>
      </div>
    </div>

    <p class="slide-hint fade-down delay-7">Presiona ← o → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.dash-grid {
  margin-top: 2.5rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.6rem;
  width: 85%;
}

.dash-card {
  background: rgba(255, 255, 255, 0.14);
  padding: 1.7rem;
  border-radius: 16px;
  text-align: left;
  backdrop-filter: blur(6px);
  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.25);
}

.dash-card.wide {
  grid-column: span 2;
}

.dash-card h2 {
  font-size: 1.6rem;
  margin-bottom: 0.5rem;
}

.dash-card p {
  font-size: 1.3rem;
  opacity: 0.92;
}

/* Animaciones */
.fade-down {
  opacity: 0;
  transform: translateY(-30px);
  animation: fadeSlide 0.8s ease forwards;
}

.zoom-in {
  opacity: 0;
  transform: scale(0.85);
  animation: zoomIn 0.7s ease forwards;
}

.delay-1 {
  animation-delay: 0.15s;
}
.delay-2 {
  animation-delay: 0.3s;
}
.delay-3 {
  animation-delay: 0.45s;
}
.delay-4 {
  animation-delay: 0.6s;
}
.delay-5 {
  animation-delay: 0.75s;
}
.delay-6 {
  animation-delay: 0.9s;
}
.delay-7 {
  animation-delay: 1.1s;
}

@keyframes fadeSlide {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes zoomIn {
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>

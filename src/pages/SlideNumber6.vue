<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title slide-fade-down">APISIX Ingress Controller</h1>

    <p class="slide-sub slide-fade-down delay-1">
      La forma nativa de integrar APISIX con Kubernetes.
    </p>

    <div class="ingress-grid">
      <div class="ing-box slide-left delay-2">
        <h2>🎯 ¿Qué es?</h2>
        <p>Un controlador que traduce objetos de Kubernetes en rutas de APISIX.</p>
      </div>

      <div class="ing-box slide-right delay-3">
        <h2>⚙️ Funciona con CRDs</h2>
        <p>ApisixRoute, ApisixUpstream, ApisixTls, ApisixConsumer.</p>
      </div>

      <div class="ing-box slide-left delay-4">
        <h2>🚀 Deploy dinámico</h2>
        <p>APISIX actualiza sus rutas sin reiniciar pods ni perder tráfico.</p>
      </div>

      <div class="ing-box slide-right delay-5">
        <h2>🔄 Sincronización en tiempo real</h2>
        <p>El Ingress escribe en ETCD y APISIX aplica los cambios instantáneamente.</p>
      </div>
    </div>

    <p class="slide-hint slide-fade-down delay-6">Presiona ← o → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.ingress-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.8rem;
  margin-top: 2.5rem;
  width: 80%;
}

.ing-box {
  background: rgba(255, 255, 255, 0.12);
  padding: 1.8rem;
  border-radius: 16px;
  text-align: left;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(4px);
}

.ing-box h2 {
  margin-bottom: 0.6rem;
  font-size: 1.6rem;
}

.ing-box p {
  font-size: 1.2rem;
  opacity: 0.95;
}

/* Animaciones */
.slide-left {
  opacity: 0;
  transform: translateX(-45px);
  animation: slideMove 0.8s ease forwards;
}

.slide-right {
  opacity: 0;
  transform: translateX(45px);
  animation: slideMove 0.8s ease forwards;
}

.slide-fade-down {
  opacity: 0;
  transform: translateY(-20px);
  animation: slideMove 0.8s ease forwards;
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

@keyframes slideMove {
  to {
    opacity: 1;
    transform: translate(0, 0);
  }
}
</style>

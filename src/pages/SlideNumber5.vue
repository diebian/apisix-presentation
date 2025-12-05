<template>
  <div class="slide-base slide-odd slide-animated">
    <h1 class="slide-title fade-in">Arquitectura de APISIX</h1>

    <p class="slide-sub fade-in delay-1">
      Separación clara entre gestión de configuración y procesamiento de tráfico.
    </p>

    <div class="arch-container">
      <div class="arch-box fade-in delay-2">
        <h2>Data Plane</h2>
        <p>Procesa el tráfico real: rutas, plugins, seguridad, logs.</p>
      </div>

      <div class="arch-arrow fade-in delay-3">⇆</div>

      <div class="arch-box fade-in delay-4">
        <h2>Control Plane</h2>
        <p>Define rutas, plugins y upstreams. Incluye Ingress Controller y Dashboard.</p>
      </div>

      <div class="arch-arrow fade-in delay-5">⇅</div>

      <div class="arch-box fade-in delay-6">
        <h2>ETCD</h2>
        <p>Almacén distribuido donde vive la configuración en tiempo real.</p>
      </div>
    </div>

    <p class="slide-hint fade-in delay-7">Presiona ← o → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
/* Layout interno */
.arch-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.8rem;
  margin-top: 2rem;
}

.arch-box {
  background: rgba(255, 255, 255, 0.13);
  padding: 1.8rem 2.2rem;
  width: 70%;
  border-radius: 18px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(6px);
}

.arch-box h2 {
  margin-bottom: 0.8rem;
  font-size: 1.9rem;
}

.arch-box p {
  font-size: 1.3rem;
  opacity: 0.9;
}

.arch-arrow {
  font-size: 2.4rem;
  opacity: 0.85;
  font-weight: 700;
}

/* Animaciones */
.fade-in {
  opacity: 0;
  transform: translateY(25px);
  animation: fadeMove 0.8s ease forwards;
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
.delay-5 {
  animation-delay: 1s;
}
.delay-6 {
  animation-delay: 1.2s;
}
.delay-7 {
  animation-delay: 1.4s;
}

@keyframes fadeMove {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

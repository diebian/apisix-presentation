<template>
  <div class="slide-base slide-odd">
    <h1 class="slide-title fade-down">Conclusiones</h1>
    <p class="slide-sub fade-down delay-1">Lo que APISIX aporta a una arquitectura moderna</p>

    <div class="conclusions-container fade-up delay-2">
      <div class="conclusion-item pop-in">
        <h2>⚡ Rendimiento</h2>
        <p>Uno de los gateways más rápidos del mercado gracias a OpenResty + NGINX + LuaJIT.</p>
      </div>

      <div class="conclusion-item pop-in delay-a">
        <h2>🛡️ Seguridad real</h2>
        <p>Autenticación, rate limiting, validación, WAF y control total del tráfico.</p>
      </div>

      <div class="conclusion-item pop-in delay-b">
        <h2>🧩 Extensibilidad total</h2>
        <p>Plugins en Lua, JavaScript, Python, Go o WASM. Ideal para lógica avanzada.</p>
      </div>

      <div class="conclusion-item pop-in delay-c">
        <h2>🚀 Observabilidad profesional</h2>
        <p>Métricas, logs estructurados y trazabilidad para análisis en tiempo real.</p>
      </div>

      <div class="conclusion-item pop-in delay-d">
        <h2>🏛️ Ideal para sistemas críticos</h2>
        <p>
          Perfecto para facturación, banca, telecom, APIs de alto volumen y servicios de misión
          crítica.
        </p>
      </div>
    </div>

    <p class="slide-hint fade-down delay-3">Gracias por su atención. ← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.conclusions-container {
  margin-top: 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  width: 80%;
  max-width: 900px;
}

.conclusion-item {
  background: rgba(255, 255, 255, 0.12);
  border-left: 6px solid #42b883;
  padding: 1.4rem;
  border-radius: 12px;
  color: white;
  backdrop-filter: blur(4px);
  transform: scale(1);
  animation: pop 0.8s ease forwards;
  opacity: 0;
}

.conclusion-item h2 {
  margin: 0 0 6px 0;
  font-size: 1.4rem;
}

.conclusion-item p {
  margin: 0;
  opacity: 0.85;
}

/* Animaciones */
@keyframes pop {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.delay-a {
  animation-delay: 0.2s;
}
.delay-b {
  animation-delay: 0.4s;
}
.delay-c {
  animation-delay: 0.6s;
}
.delay-d {
  animation-delay: 0.8s;
}

.pop-in {
  animation: pop 0.7s ease forwards;
}
</style>

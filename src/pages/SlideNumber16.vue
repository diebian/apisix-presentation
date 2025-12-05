<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title fade-down">Top 10 Plugins Esenciales de APISIX</h1>
    <p class="slide-sub fade-down delay-1">
      Seguridad • Performance • Observabilidad • Productividad
    </p>

    <div class="plugin-list">
      <!-- 1 -->
      <div class="plugin-card fade-up delay-2">
        <div class="icon">🛡️</div>
        <h2>1. <strong>jwt-auth</strong></h2>
        <p>Protección por tokens JWT sin tocar el backend.</p>
        <small>Ideal para microservicios independientes.</small>
      </div>

      <!-- 2 -->
      <div class="plugin-card fade-up delay-3">
        <div class="icon">⛔</div>
        <h2>2. <strong>limit-count</strong></h2>
        <p>Rate limiting por minuto / hora / usuario / IP.</p>
        <small>Evita abusos, bots y overload al backend.</small>
      </div>

      <!-- 3 -->
      <div class="plugin-card fade-up delay-4">
        <div class="icon">🔁</div>
        <h2>3. <strong>proxy-rewrite</strong></h2>
        <p>Modificar rutas, headers y query params dinámicamente.</p>
        <small>Perfecto para versionado de APIs.</small>
      </div>

      <!-- 4 -->
      <div class="plugin-card fade-up delay-5">
        <div class="icon">📤</div>
        <h2>4. <strong>request-transformer</strong></h2>
        <p>Transforma requests sin tocar microservicios.</p>
        <small>Añadir headers, normalizar payloads, borrar campos.</small>
      </div>

      <!-- 5 -->
      <div class="plugin-card fade-up delay-6">
        <div class="icon">📥</div>
        <h2>5. <strong>response-rewrite</strong></h2>
        <p>Modificar cuerpo y status code antes del cliente.</p>
        <small>Útil para mensajes homogéneos.</small>
      </div>

      <!-- 6 -->
      <div class="plugin-card fade-up delay-7">
        <div class="icon">🔀</div>
        <h2>6. <strong>traffic-split</strong></h2>
        <p>Canary releases y routing por porcentaje.</p>
        <small>Deploy sin miedo.</small>
      </div>

      <!-- 7 -->
      <div class="plugin-card fade-up delay-8">
        <div class="icon">📊</div>
        <h2>7. <strong>prometheus</strong></h2>
        <p>Exposición de métricas nativas para Grafana.</p>
        <small>Latencia, QPS, status codes, upstream health.</small>
      </div>

      <!-- 8 -->
      <div class="plugin-card fade-up delay-9">
        <div class="icon">📝</div>
        <h2>8. <strong>http-logger</strong></h2>
        <p>Logs en Loki, Elastic, Kafka o cualquier endpoint.</p>
        <small>Total trazabilidad del tráfico.</small>
      </div>

      <!-- 9 -->
      <div class="plugin-card fade-up delay-10">
        <div class="icon">🧬</div>
        <h2>9. <strong>grpc-transcode</strong></h2>
        <p>Convierte HTTP ↔ gRPC automáticamente.</p>
        <small>Ideal para microservicios modernos.</small>
      </div>

      <!-- 10 -->
      <div class="plugin-card fade-up delay-11">
        <div class="icon">🔍</div>
        <h2>10. <strong>wolf-rbac</strong></h2>
        <p>Control de acceso por roles de forma centralizada.</p>
        <small>Administración multi-tenant de APIs.</small>
      </div>
    </div>

    <p class="slide-hint fade-down delay-12">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.plugin-list {
  margin-top: 2rem;
  width: 75%;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.plugin-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.4rem;
  border-radius: 14px;
  backdrop-filter: blur(6px);
  color: #fff;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.plugin-card:hover {
  transform: translateX(10px) scale(1.02);
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.45);
}

.icon {
  font-size: 2.2rem;
  margin-bottom: 0.3rem;
  animation: float 2.5s infinite ease-in-out;
}

/* float animation */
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

/* Text */
h2 {
  font-size: 1.6rem;
  margin-bottom: 0.3rem;
}
small {
  opacity: 0.8;
}

/* Animaciones */
.fade-up {
  opacity: 0;
  transform: translateY(45px);
  animation: fadeUp 1s ease forwards;
}
.fade-down {
  opacity: 0;
  transform: translateY(-45px);
  animation: fadeDown 1s ease forwards;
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

.delay-1 {
  animation-delay: 0.15s;
}
.delay-2 {
  animation-delay: 0.2s;
}
.delay-3 {
  animation-delay: 0.35s;
}
.delay-4 {
  animation-delay: 0.5s;
}
.delay-5 {
  animation-delay: 0.65s;
}
.delay-6 {
  animation-delay: 0.8s;
}
.delay-7 {
  animation-delay: 0.95s;
}
.delay-8 {
  animation-delay: 1.1s;
}
.delay-9 {
  animation-delay: 1.25s;
}
.delay-10 {
  animation-delay: 1.4s;
}
.delay-11 {
  animation-delay: 1.55s;
}
.delay-12 {
  animation-delay: 1.7s;
}
</style>

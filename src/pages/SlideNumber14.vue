<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title fade-down">Observabilidad en APISIX</h1>
    <p class="slide-sub fade-down delay-1">Métricas • Logs • Tracing • Dashboards</p>

    <!-- MÉTRICAS -->
    <div class="obs-block fade-up delay-2">
      <h2 class="obs-title">📊 Métricas (Prometheus)</h2>
      <p class="obs-desc">
        APISIX expone métricas nativas para entender rendimiento, latencia, errores, upstreams y
        tráfico.
      </p>

      <!-- GRAFICO SIMULADO -->
      <div class="fake-chart">
        <div class="chart-bar bar1"></div>
        <div class="chart-bar bar2"></div>
        <div class="chart-bar bar3"></div>
        <div class="chart-bar bar4"></div>
      </div>

      <pre class="plugin-code"><code>
prometheus:
  enable_export_server: true
  export_uri: "/apisix/prometheus/metrics"
      </code></pre>

      <pre class="query"><code>
# Ejemplo (PromQL):
rate(apisix_http_status_total{code="500"}[5m])
      </code></pre>
    </div>

    <!-- LOGS -->
    <div class="obs-block fade-up delay-3">
      <h2 class="obs-title">📜 Logs estructurados</h2>
      <p class="obs-desc">
        Envío directo a Loki, Elasticsearch, Kafka o file. Logs JSON → perfectos para búsquedas
        rápidas.
      </p>

      <div class="fake-log">
        <p>{ "status": 200, "route": "login", "latency": 34ms }</p>
        <p>{ "status": 500, "route": "users", "latency": 120ms }</p>
        <p>{ "status": 401, "route": "admin", "latency": 12ms }</p>
      </div>

      <pre class="plugin-code"><code>
http-logger:
  uri: "http://loki:3100/loki/api/v1/push"
      </code></pre>
    </div>

    <!-- TRACING -->
    <div class="obs-block fade-up delay-4">
      <h2 class="obs-title">🎯 Tracing distribuido</h2>
      <p class="obs-desc">
        Integración con Jaeger / Zipkin / OpenTelemetry para visualizar cada salto entre
        microservicios.
      </p>

      <div class="trace-flow">
        <span class="trace-node">Client</span>
        <span class="trace-arrow">→</span>
        <span class="trace-node">APISIX</span>
        <span class="trace-arrow">→</span>
        <span class="trace-node">Service A</span>
        <span class="trace-arrow">→</span>
        <span class="trace-node">DB</span>
      </div>

      <pre class="plugin-code"><code>
zipkin:
  endpoint: "http://jaeger:9411/api/v2/spans"
  sample_ratio: 0.5
      </code></pre>
    </div>

    <p class="slide-hint fade-down delay-6">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.obs-block {
  margin-top: 2rem;
  background: rgba(255, 255, 255, 0.12);
  padding: 1.8rem;
  border-radius: 18px;
  width: 75%;
  backdrop-filter: blur(6px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
}
.obs-title {
  font-size: 2rem;
  margin-bottom: 0.6rem;
}
.obs-desc {
  margin-bottom: 1rem;
  opacity: 0.9;
}

/* ─────────── GRAFICO PROMETHEUS SIMULADO ─────────── */
.fake-chart {
  display: flex;
  height: 140px;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 1rem;
}
.chart-bar {
  width: 40px;
  background: rgba(66, 184, 131, 0.85);
  border-radius: 8px;
  animation: grow 2s ease-in-out infinite alternate;
}
.bar1 {
  height: 30%;
  animation-delay: 0.1s;
}
.bar2 {
  height: 50%;
  animation-delay: 0.3s;
}
.bar3 {
  height: 75%;
  animation-delay: 0.5s;
}
.bar4 {
  height: 40%;
  animation-delay: 0.7s;
}

@keyframes grow {
  to {
    height: 95%;
  }
}

/* ─────────── LOGS SIMULADOS ─────────── */
.fake-log {
  background: rgba(0, 0, 0, 0.35);
  padding: 1rem;
  border-radius: 12px;
  font-family: monospace;
  color: #d8ffe4;
  margin-bottom: 1rem;
}
.fake-log p {
  margin: 0.2rem 0;
}

/* ─────────── TRACING SIMULADO ─────────── */
.trace-flow {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 1rem;
}
.trace-node {
  background: rgba(255, 255, 255, 0.15);
  padding: 0.5rem 1rem;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  font-weight: 600;
}
.trace-arrow {
  font-size: 1.8rem;
  color: #fff;
  animation: pulseArrow 1s infinite ease-in-out;
}

@keyframes pulseArrow {
  0% {
    opacity: 0.4;
    transform: translateX(0);
  }
  50% {
    opacity: 1;
    transform: translateX(4px);
  }
  100% {
    opacity: 0.4;
    transform: translateX(0);
  }
}

/* Código */
pre {
  background: rgba(0, 0, 0, 0.25);
  padding: 1rem;
  border-radius: 10px;
  font-size: 0.92rem;
  color: #d6fff3;
}
.plugin-code {
  margin-top: 1rem;
}
.query {
  margin-top: 0.5rem;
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

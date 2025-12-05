<template>
  <div class="slide-base slide-odd">
    <h1 class="slide-title fade-down">Logging Avanzado en APISIX</h1>
    <p class="slide-sub fade-down delay-1">
      JSON Logs • Loki • Elastic • Kafka • S3 • Observabilidad real
    </p>

    <!-- BLOQUE 1: LOGS ESTRUCTURADOS -->
    <div class="log-block fade-up delay-2">
      <h2 class="log-title">📜 Logs estructurados (JSON)</h2>
      <p class="log-desc">
        APISIX genera logs en JSON para análisis automático en plataformas modernas.
      </p>

      <div class="log-sample">
        <p>{ "route": "login", "status": 200, "latency": 31, "client_ip": "10.1.1.8" }</p>
        <p>{ "route": "users", "status": 500, "latency": 120, "error": "DB timeout" }</p>
        <p>{ "route": "admin", "status": 403, "reason": "forbidden" }</p>
      </div>

      <pre class="plugin-code"><code>
file-logger:
  path: "/usr/local/apisix/logs/access.log"
  format: "json"
      </code></pre>
    </div>

    <!-- BLOQUE 2: ENVÍO A LOKI -->
    <div class="log-block fade-up delay-3">
      <h2 class="log-title">📥 Loki + Promtail</h2>
      <p class="log-desc">Logs enviados en streaming para búsqueda instantánea por labels.</p>

      <div class="loki-sample">
        <div class="loki-line">
          <span class="loki-label">{status="200",service="users"}</span>
          <span class="loki-msg">GET /users → 34ms</span>
        </div>

        <div class="loki-line">
          <span class="loki-label error">{status="500",service="orders"}</span>
          <span class="loki-msg">POST /orders → timeout</span>
        </div>

        <div class="loki-line">
          <span class="loki-label warn">{status="429",service="login"}</span>
          <span class="loki-msg">Rate limit exceeded</span>
        </div>
      </div>

      <pre class="plugin-code"><code>
http-logger:
  uri: "http://loki:3100/loki/api/v1/push"
  timeout: 3
      </code></pre>
    </div>

    <!-- BLOQUE 3: ENVÍO A ELASTICSEARCH -->
    <div class="log-block fade-up delay-4">
      <h2 class="log-title">🔎 Elasticsearch</h2>
      <p class="log-desc">Indexación automática y dashboards en Kibana.</p>

      <div class="es-sample">
        <p><span class="es-key">route</span>: "search"</p>
        <p><span class="es-key">status</span>: 200</p>
        <p><span class="es-key">latency</span>: 12</p>
        <p><span class="es-key">user</span>: "cliente_123"</p>
      </div>

      <pre class="plugin-code"><code>
elastic-logger:
  host: "http://elasticsearch:9200"
  index: "apisix-logs"
      </code></pre>
    </div>

    <!-- BLOQUE 4: ENVÍO A KAFKA -->
    <div class="log-block fade-up delay-5">
      <h2 class="log-title">📡 Kafka Streaming</h2>
      <p class="log-desc">Ideal para arquitecturas event-driven y pipelines de datos.</p>

      <div class="kafka-sample">
        <p>{"event": "api_hit", "route": "/payments", "status": 200}</p>
      </div>

      <pre class="plugin-code"><code>
kafka-logger:
  broker_list: "kafka:9092"
  kafka_topic: "apisix-events"
      </code></pre>
    </div>

    <p class="slide-hint fade-down delay-6">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.log-block {
  margin-top: 2rem;
  background: rgba(255, 255, 255, 0.12);
  padding: 1.8rem;
  border-radius: 18px;
  width: 75%;
  backdrop-filter: blur(6px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
}

.log-title {
  font-size: 2rem;
  margin-bottom: 0.6rem;
}

.log-desc {
  margin-bottom: 1rem;
  opacity: 0.9;
}

/* ───── JSON LOGS ───── */
.log-sample {
  background: rgba(0, 0, 0, 0.4);
  padding: 1rem;
  border-radius: 12px;
  color: #d8ffe4;
  font-family: monospace;
  margin-bottom: 1rem;
}

/* ───── LOKI STYLE ───── */
.loki-sample {
  background: rgba(0, 0, 0, 0.3);
  padding: 1rem;
  border-radius: 12px;
  font-family: monospace;
  margin-bottom: 1rem;
}

.loki-line {
  display: flex;
  gap: 14px;
  margin-bottom: 0.4rem;
}

.loki-label {
  color: #72ffb4;
}
.loki-label.error {
  color: #ff6a6a;
}
.loki-label.warn {
  color: #ffd966;
}
.loki-msg {
  color: #e8faff;
}

/* ───── ELASTIC STYLE ───── */
.es-sample {
  background: rgba(0, 0, 0, 0.3);
  padding: 1rem;
  border-radius: 12px;
  font-family: monospace;
  margin-bottom: 1rem;
}

.es-key {
  color: #6ee7ff;
}

/* ───── KAFKA STYLE ───── */
.kafka-sample {
  background: rgba(0, 0, 0, 0.4);
  padding: 1rem;
  border-radius: 12px;
  font-family: monospace;
  color: #f8ffd8;
  margin-bottom: 1rem;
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

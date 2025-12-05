<template>
  <div class="slide-base slide-even routing-slide">
    <h1 class="slide-title fade-down">Routing Inteligente en APISIX</h1>

    <p class="slide-sub fade-down delay-1">
      APISIX soporta rutas avanzadas por <em>host</em>, <em>path</em>, <em>método</em>,
      <em>prioridad</em> y expresiones lógicas.
    </p>

    <div class="routing-diagram fade-up delay-2">
      <div class="node n1">Cliente</div>
      <div class="arrow a1">→</div>
      <div class="node n2">APISIX</div>
      <div class="arrow a2">→</div>
      <div class="node n3">Upstream</div>
    </div>

    <div class="code-box fade-up delay-3">
      <pre><code>
# Ejemplo de ruta inteligente en APISIX
route:
  uri: "/api/v1/orders/*"
  host: "api.empresa.com"
  methods: ["GET", "POST"]
  priority: 10
  vars:
    - ["http_user_agent", "~*", "Chrome"]
  upstream:
    type: roundrobin
    nodes:
      "10.0.0.21:9000": 1
      "10.0.0.22:9000": 1
      </code></pre>
    </div>

    <ul class="slide-list fade-up delay-4">
      <li>✔ Matching avanzado por <strong>UA, IP, headers y variables NGINX</strong>.</li>
      <li>✔ Prioridad entre rutas para resolver conflictos.</li>
      <li>✔ Rutas dinámicas sin reiniciar el Gateway.</li>
      <li>✔ Balanceo automático hacia múltiples upstreams.</li>
      <li>✔ Soporte para <strong>regex</strong> y <strong>wildcards</strong>.</li>
      <li>✔ Todo configurado vía Dashboard, API o CRDs en Kubernetes.</li>
    </ul>

    <p class="slide-hint fade-down delay-5">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
/* Nodos del diagrama */
.routing-diagram {
  margin-top: 2.5rem;
  display: flex;
  align-items: center;
  gap: 1.4rem;
}

.node {
  background: rgba(255, 255, 255, 0.14);
  padding: 1rem 2rem;
  border-radius: 14px;
  font-size: 1.4rem;
  font-weight: 600;
  backdrop-filter: blur(4px);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.25);
}

.arrow {
  font-size: 2rem;
  font-weight: bold;
  opacity: 0.8;
  animation: arrowPulse 1.6s infinite ease-in-out;
}

@keyframes arrowPulse {
  0% {
    transform: translateX(0);
    opacity: 0.6;
  }
  50% {
    transform: translateX(6px);
    opacity: 1;
  }
  100% {
    transform: translateX(0);
    opacity: 0.6;
  }
}

/* Caja de código */
.code-box {
  background: rgba(0, 0, 0, 0.55);
  padding: 1rem 1.4rem;
  margin-top: 2rem;
  width: 80%;
  border-radius: 16px;
  text-align: left;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
}

.code-box pre {
  white-space: pre-wrap;
  font-size: 1.05rem;
  color: #b7ffcf;
  line-height: 1.4rem;
}

/* Animaciones */
.fade-up {
  opacity: 0;
  transform: translateY(35px);
  animation: fadeUp 0.9s ease forwards;
}

.fade-down {
  opacity: 0;
  transform: translateY(-25px);
  animation: fadeDown 0.9s ease forwards;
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

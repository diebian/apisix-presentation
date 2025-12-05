<template>
  <div class="slide-base slide-odd">
    <h1 class="slide-title fade-down">Upstreams & Load Balancing</h1>

    <p class="slide-sub fade-down delay-1">
      APISIX permite definir clusters de upstreams con algoritmos avanzados de balanceo.
    </p>

    <!-- DIAGRAMA -->
    <div class="upstream-diagram fade-up delay-2">
      <div class="node client">Cliente</div>

      <div class="arrow">→</div>

      <div class="node apisix">APISIX<br /><small>Gateway</small></div>

      <div class="arrow">→</div>

      <div class="upstream-group">
        <div class="server s1">10.0.0.21<br />9000</div>
        <div class="server s2">10.0.0.22<br />9000</div>
        <div class="server s3">10.0.0.23<br />9000</div>
      </div>
    </div>

    <!-- BLOQUE DE CÓDIGO -->
    <div class="code-box fade-up delay-3">
      <pre><code>
upstream:
  type: roundrobin
  checks:
    active:
      timeout: 2
      http_path: "/health"
  nodes:
    "10.0.0.21:9000": 2
    "10.0.0.22:9000": 1
    "10.0.0.23:9000": 1
      </code></pre>
    </div>

    <!-- LISTA -->
    <ul class="slide-list fade-up delay-4">
      <li>
        ✔ Algoritmos: <em>round-robin</em>, <em>least-connections</em>, <em>consistent-hash</em>.
      </li>
      <li>✔ Health checks activos & pasivos.</li>
      <li>✔ Manejo de weights para distribuir tráfico.</li>
      <li>✔ Observabilidad integrada.</li>
      <li>✔ Reintentos automáticos.</li>
    </ul>

    <p class="slide-hint fade-down delay-5">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
/* DIAGRAMA */
.upstream-diagram {
  margin-top: 2.8rem;
  display: flex;
  align-items: center;
  gap: 1.4rem;
}

.node {
  background: rgba(255, 255, 255, 0.15);
  padding: 1.1rem 2rem;
  border-radius: 14px;
  font-size: 1.4rem;
  font-weight: 600;
  backdrop-filter: blur(4px);
  text-align: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

.server {
  background: rgba(255, 255, 255, 0.12);
  padding: 1rem;
  border-radius: 10px;
  width: 110px;
  text-align: center;
  font-size: 1.2rem;
  font-weight: 600;
  animation: serverPulse 2.4s infinite ease-in-out;
  border: 2px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 0 18px rgba(0, 255, 180, 0.3);
}

.upstream-group {
  display: flex;
  gap: 1rem;
}

@keyframes serverPulse {
  0% {
    transform: scale(1);
    opacity: 0.75;
  }
  50% {
    transform: scale(1.07);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 0.75;
  }
}

.arrow {
  font-size: 2.2rem;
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
    transform: translateX(8px);
    opacity: 1;
  }
  100% {
    transform: translateX(0);
    opacity: 0.6;
  }
}

/* BLOQUE DE CÓDIGO */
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

/* ANIMACIONES GLOBALES */
.fade-up {
  opacity: 0;
  transform: translateY(40px);
  animation: fadeUp 0.9s ease forwards;
}
.fade-down {
  opacity: 0;
  transform: translateY(-35px);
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

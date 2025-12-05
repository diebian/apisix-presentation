<template>
  <div class="slide-base slide-odd">
    <h1 class="slide-title fade-down">Canary Releases & Blue/Green</h1>

    <p class="slide-sub fade-down delay-1">
      Despliegues progresivos sin afectar usuarios ni romper producción.
    </p>

    <!-- BLOQUE 1 – Canary Releases -->
    <div class="deploy-block fade-up delay-2">
      <h2 class="deploy-title">🟡 Canary Releases</h2>
      <p class="deploy-desc">
        Envía un porcentaje del tráfico a una nueva versión (v2) mientras la mayoría (v1) sigue
        estable. Ideal para validar sin riesgo.
      </p>

      <div class="before-after">
        <div class="before">
          <h3>Antes</h3>
          <pre><code>
Todo el tráfico → v1
No hay forma de probar v2 sin afectar producción.
          </code></pre>
        </div>
        <div class="after">
          <h3>Después</h3>
          <pre><code>
80% → v1
20% → v2
Control total del porcentaje en tiempo real.
          </code></pre>
        </div>
      </div>

      <pre class="plugin-code"><code>
# APISIX: Canary con bajo riesgo
upstream:
  nodes:
    "svc-v1:80": 80
    "svc-v2:80": 20
  type: "roundrobin"
      </code></pre>
    </div>

    <!-- BLOQUE 2 – Reglas inteligentes -->
    <div class="deploy-block fade-up delay-3">
      <h2 class="deploy-title">🎯 Canary Inteligente con reglas</h2>
      <p class="deploy-desc">
        APISIX permite redirigir tráfico a v2 no solo por porcentaje, sino por:
      </p>

      <ul class="feature-list">
        <li>✔ Usuarios beta</li>
        <li>✔ Dispositivo móvil → v2</li>
        <li>✔ Headers especiales: <em>X-Canary: true</em></li>
        <li>✔ Geolocalización (solo Bolivia → v2)</li>
      </ul>

      <pre class="plugin-code"><code>
vars:
  - ["http_x_canary", "==", "true"]
upstream_id: "v2-upstream"
      </code></pre>
    </div>

    <!-- BLOQUE 3 – Blue/Green -->
    <div class="deploy-block fade-up delay-4">
      <h2 class="deploy-title">🔵🟢 Blue / Green Deployments</h2>
      <p class="deploy-desc">
        Dos versiones vivas al mismo tiempo: <strong>Blue = producción actual</strong>,
        <strong>Green = nueva versión lista para activarse instantáneamente</strong>.
      </p>

      <div class="before-after">
        <div class="before">
          <h3>Antes</h3>
          <pre><code>
Blue = v1 (producción)
Green = v2 (esperando)

Cambio requiere reinicios y downtime.
          </code></pre>
        </div>

        <div class="after">
          <h3>Después</h3>
          <pre><code>
Blue y Green vivos simultáneamente.
Switch instantáneo sin downtime.
Rollback en 1 segundo.
          </code></pre>
        </div>
      </div>

      <pre class="plugin-code"><code>
# En APISIX: cambio instantáneo de upstream
route:
  upstream_id: "green-upstream"  # antes: blue-upstream
      </code></pre>
    </div>

    <!-- BLOQUE 4 – Rollback -->
    <div class="deploy-block fade-up delay-5">
      <h2 class="deploy-title">⏪ Rollback instantáneo</h2>
      <p class="deploy-desc">
        Si v2 falla, simplemente apunta la ruta a v1. No reinicias backend. No apagas servicios. No
        pierdes sessions.
      </p>

      <pre class="plugin-code"><code>
# Rollback
route:
  upstream_id: "blue-upstream"
      </code></pre>
    </div>

    <p class="slide-hint fade-down delay-6">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.deploy-block {
  margin-top: 2rem;
  background: rgba(255, 255, 255, 0.12);
  padding: 1.8rem;
  border-radius: 18px;
  width: 75%;
  backdrop-filter: blur(6px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
}

.deploy-title {
  font-size: 2rem;
  margin-bottom: 0.6rem;
}

.deploy-desc {
  margin-bottom: 1rem;
  opacity: 0.9;
}

.feature-list {
  margin-left: 1.2rem;
  margin-bottom: 1rem;
}

.before-after {
  display: flex;
  gap: 2rem;
  justify-content: space-between;
}

.before,
.after {
  width: 48%;
}

pre {
  background: rgba(0, 0, 0, 0.25);
  padding: 1rem;
  border-radius: 10px;
  font-size: 0.92rem;
  color: #d6fff3;
}

.plugin-code {
  margin-top: 1.2rem;
  font-size: 0.9rem;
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

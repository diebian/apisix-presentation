<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title fade-down">Casos Reales – Facturación & SIAT</h1>
    <p class="slide-sub fade-down delay-1">
      Cómo APISIX mejora los módulos de facturación e integración con impuestos
    </p>

    <!-- Caso 1 -->
    <div class="usecase-block fade-up delay-2">
      <h2 class="uc-title">🧾 1. Validación automática de CUFD / CUIS</h2>
      <p class="uc-desc">
        APISIX intercepta solicitudes, valida tokens, revisa expiración de CUFD, y evita que
        servicios internos reciban peticiones inválidas.
      </p>

      <pre class="diagram"><code>
Petición → APISIX
        → plugin: validar CUFD
        → si expirado: renovar CUFD automáticamente
        → backend
      </code></pre>
    </div>

    <!-- Caso 2 -->
    <div class="usecase-block fade-up delay-3">
      <h2 class="uc-title">📡 2. Reintentos automáticos para envío al SIAT</h2>
      <p class="uc-desc">
        Si el SIN/SIAT está lento o responde “Error en Base de Datos”, APISIX mantiene políticas de
        reintentos sin bloquear el backend.
      </p>

      <pre class="diagram"><code>
APISIX Retry Logic:
  - retry: 3 intentos
  - backoff: exponencial
  - timeout: 3s
      </code></pre>
    </div>

    <!-- Caso 3 -->
    <div class="usecase-block fade-up delay-4">
      <h2 class="uc-title">🔐 3. Firmado digital y control de integridad</h2>
      <p class="uc-desc">
        APISIX garantiza que las facturas viajen firmadas y que su payload no sea modificado,
        aplicando hashing SHA-256 y control de integridad.
      </p>

      <pre class="diagram"><code>
Entrada:
  factura JSON → plugin de firma → hash SHA-256

Salida:
  factura firmada + header "X-Signature-Valid: true"
      </code></pre>
    </div>

    <!-- Caso 4 -->
    <div class="usecase-block fade-up delay-5">
      <h2 class="uc-title">🟦 4. Control de límite por modalidad</h2>
      <p class="uc-desc">
        APISIX aplica reglas de límite distintas para facturación electrónica, computarizada,
        manual, contingencia y eventos significativos.
      </p>

      <pre class="diagram"><code>
Reglas:
  modalidad electrónica → 100 req/s
  modalidad computarizada → 40 req/s
  contingencia → 5 req/s
      </code></pre>
    </div>

    <!-- Caso 5 -->
    <div class="usecase-block fade-up delay-6">
      <h2 class="uc-title">📊 5. Auditoría y trazabilidad completa por NIT</h2>
      <p class="uc-desc">
        APISIX agrega trazabilidad por NIT, sucursal, punto de venta y modalidad. Cada factura deja
        huella completa para auditorías del SIN.
      </p>

      <pre class="diagram"><code>
APISIX Log:
  nit=12345601
  pv=3
  factura=F013-000233
  modalidad=electrónica
  estado=ENVIADA
      </code></pre>
    </div>

    <p class="slide-hint fade-down delay-7">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.usecase-block {
  margin-top: 1.8rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.4rem;
  border-radius: 16px;
  width: 78%;
  backdrop-filter: blur(6px);
  color: #fff;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.3);
}

.uc-title {
  font-size: 1.7rem;
  margin-bottom: 0.3rem;
}

.uc-desc {
  opacity: 0.95;
  margin-bottom: 1rem;
}

.diagram {
  background: rgba(0, 0, 0, 0.4);
  padding: 1rem;
  border-radius: 12px;
  font-family: monospace;
  color: #d6fff3;
  font-size: 0.95rem;
}

/* Animaciones */
.fade-up {
  opacity: 0;
  transform: translateY(40px);
  animation: fadeUp 1s ease forwards;
}
.fade-down {
  opacity: 0;
  transform: translateY(-40px);
  animation: fadeDown 1s ease forwards;
}

.delay-1 {
  animation-delay: 0.15s;
}
delay-2 {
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
  animation-delay: 1.05s;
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

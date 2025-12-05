<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title fade-down">Flujo completo Cliente → APISIX → Servicios</h1>
    <p class="slide-sub fade-down delay-1">Arquitectura dinámica paso a paso</p>

    <div class="flow-container fade-up delay-2">
      <!-- CLIENT BLOCK -->
      <div class="block client">
        <h2>👤 Cliente</h2>
        <p>Browser / App móvil / POS</p>
      </div>

      <!-- ARROWS -->
      <div class="arrow fade-loop">➜</div>

      <!-- APISIX BLOCK -->
      <div class="block apisix">
        <h2>🟩 APISIX Gateway</h2>
        <ul>
          <li>Auth (JWT / API Key)</li>
          <li>Rate limiting</li>
          <li>Validación CUFD/CUIS</li>
          <li>Transformación de payload</li>
          <li>Logs + Observabilidad</li>
        </ul>
      </div>

      <div class="arrow fade-loop delay-a">➜</div>

      <!-- UNICORE BLOCK -->
      <div class="block unisys">
        <h2>🟦 UNICORE</h2>
        <p>Microservicios de Facturación:</p>
        <ul>
          <li>EmitirFactura</li>
          <li>RegistrarEvento</li>
          <li>Notificaciones</li>
          <li>Persistencia PostgreSQL</li>
        </ul>
      </div>

      <div class="arrow fade-loop delay-b">➜</div>

      <!-- SIAT -->
      <div class="block siat">
        <h2>🟧 SIAT / SIN</h2>
        <p>Validación, Recepción y Autorización</p>
      </div>
    </div>

    <p class="slide-hint fade-down delay-3">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
/* Main blocks container */
.flow-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.8rem;
  margin-top: 2.4rem;
}

/* Generic box blocks */
.block {
  width: 260px;
  padding: 1.4rem;
  border-radius: 18px;
  color: white;
  text-align: center;
  transform: translateY(0);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.35);
  animation: float 5s ease-in-out infinite;
}

.block h2 {
  font-size: 1.5rem;
  margin-bottom: 8px;
}

.block ul {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 0.95rem;
  opacity: 0.9;
}

.block li {
  margin: 6px 0;
}

/* Individual colors */
.client {
  background: linear-gradient(135deg, #7bdff2, #4da1c4);
}

.apisix {
  background: linear-gradient(135deg, #42b883, #218067);
}

.unisys {
  background: linear-gradient(135deg, #35495e, #1c2b3a);
}

.siat {
  background: linear-gradient(135deg, #ff9d43, #ff6a00);
}

/* Animated arrow */
.arrow {
  font-size: 2.8rem;
  color: #fff;
  animation: ping 2s infinite ease-in-out;
  opacity: 0.7;
}

.delay-a {
  animation-delay: 0.4s;
}
.delay-b {
  animation-delay: 0.8s;
}

/* Animations */
@keyframes ping {
  0% {
    opacity: 0.2;
    transform: translateX(0);
  }
  50% {
    opacity: 1;
    transform: translateX(8px);
  }
  100% {
    opacity: 0.2;
    transform: translateX(0);
  }
}

@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
}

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
.delay-2 {
  animation-delay: 0.3s;
}
.delay-3 {
  animation-delay: 0.6s;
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

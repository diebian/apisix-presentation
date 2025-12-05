<template>
  <div class="slide-base slide-odd">
    <h1 class="slide-title fade-down">Autenticación y Seguridad en APISIX</h1>

    <p class="slide-sub fade-down delay-1">JWT • Key-Auth • HMAC • API Key Rotation</p>

    <!-- GRID PRINCIPAL -->
    <div class="auth-grid fade-up delay-2">
      <!-- JWT -->
      <div class="auth-card pulse">
        <div class="icon">🔐</div>
        <h2>JWT Auth</h2>
        <p>Validación de tokens firmados con HS256/RS256.</p>
        <pre><code>
jwt-auth:
  key: "super-secret"
  header: "Authorization"
        </code></pre>
      </div>

      <!-- Key-Auth -->
      <div class="auth-card pulse">
        <div class="icon">🗝️</div>
        <h2>Key-Auth</h2>
        <p>Protege rutas usando API Keys individuales.</p>
        <pre><code>
key-auth:
  header: "X-API-Key"
        </code></pre>
      </div>

      <!-- HMAC Auth -->
      <div class="auth-card pulse">
        <div class="icon">📡</div>
        <h2>HMAC Auth</h2>
        <p>Firmas criptográficas por request.</p>
        <pre><code>
hmac-auth:
  algorithm: "hmac-sha256"
        </code></pre>
      </div>

      <!-- API Key Rotation -->
      <div class="auth-card pulse">
        <div class="icon">🔄</div>
        <h2>API Key Rotation</h2>
        <p>Rotación automática con múltiples claves activas.</p>
        <pre><code>
consumer:
  key-auth:
    keys:
      - "key-old"
      - "key-new"
        </code></pre>
      </div>
    </div>

    <p class="slide-hint fade-down delay-4">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.auth-grid {
  margin-top: 2.2rem;
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
}

.auth-card {
  width: 260px;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.3rem;
  border-radius: 16px;
  backdrop-filter: blur(5px);
  color: #fff;
  text-align: center;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
  transition: transform 0.3s ease;
}
.auth-card:hover {
  transform: translateY(-8px) scale(1.04);
}

.icon {
  font-size: 2.5rem;
  margin-bottom: 0.6rem;
  animation: float 2.4s infinite ease-in-out;
}

/* Animaciones bonitas */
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

pre {
  text-align: left;
  margin-top: 0.7rem;
  font-size: 0.9rem;
  color: #c8eaff;
}

/* Global animations */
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

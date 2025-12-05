<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title fade-down">Transformaciones de Payload</h1>
    <p class="slide-sub fade-down delay-1">Modifica requests y responses sin tocar el backend.</p>

    <!-- BLOQUE 1 -->
    <div class="transform-block fade-up delay-2">
      <h2 class="transform-title">🛠️ proxy-rewrite</h2>

      <p class="transform-desc">
        Cambia la ruta, el host o los headers antes de llegar al backend.
      </p>

      <div class="before-after">
        <div class="before">
          <h3>Antes</h3>
          <pre><code>
GET /users HTTP/1.1
Host: api.miapp.com
          </code></pre>
        </div>

        <div class="after">
          <h3>Después</h3>
          <pre><code>
GET /v2/internal/users HTTP/1.1
Host: svc-users.internal
X-Source: APISIX
          </code></pre>
        </div>
      </div>

      <pre class="plugin-code"><code>
proxy-rewrite:
  uri: "/v2/internal/users"
  host: "svc-users.internal"
  headers:
    X-Source: "APISIX"
      </code></pre>
    </div>

    <!-- BLOQUE 2 -->
    <div class="transform-block fade-up delay-3">
      <h2 class="transform-title">📤 request-transformer</h2>

      <p class="transform-desc">
        Añade, elimina o modifica headers/body antes de enviar al backend.
      </p>

      <div class="before-after">
        <div class="before">
          <h3>Antes</h3>
          <pre><code>
POST /login
Body:
{ "user": "diego" }
          </code></pre>
        </div>

        <div class="after">
          <h3>Después</h3>
          <pre><code>
POST /login
Body:
{ "user": "diego", "app_version": "1.0.9" }
X-Debug: 1
          </code></pre>
        </div>
      </div>

      <pre class="plugin-code"><code>
request-transformer:
  add:
    headers: ["X-Debug:1"]
    json: ["app_version:1.0.9"]
      </code></pre>
    </div>

    <!-- BLOQUE 3 -->
    <div class="transform-block fade-up delay-4">
      <h2 class="transform-title">🔁 response-rewrite</h2>

      <p class="transform-desc">
        Reescribe el status code, headers o incluso el body del response.
      </p>

      <div class="before-after">
        <div class="before">
          <h3>Antes</h3>
          <pre><code>
HTTP/1.1 500 Internal Server Error
Body: "Error interno"
          </code></pre>
        </div>

        <div class="after">
          <h3>Después</h3>
          <pre><code>
HTTP/1.1 202 Accepted
Body: "Procesando solicitud..."
          </code></pre>
        </div>
      </div>

      <pre class="plugin-code"><code>
response-rewrite:
  status_code: 202
  body: "Procesando solicitud..."
      </code></pre>
    </div>

    <!-- BLOQUE 4 -->
    <div class="transform-block fade-up delay-5">
      <h2 class="transform-title">🔧 body-transformer</h2>

      <p class="transform-desc">
        Modifica el JSON completo del backend sin tocar código del microservicio.
      </p>

      <div class="before-after">
        <div class="before">
          <h3>Antes</h3>
          <pre><code>
{
  "id": 12,
  "name": "API",
  "internal_id": "abc123"
}
          </code></pre>
        </div>

        <div class="after">
          <h3>Después</h3>
          <pre><code>
{
  "id": 12,
  "name": "API"
}
          </code></pre>
        </div>
      </div>

      <pre class="plugin-code"><code>
body-transformer:
  remove:
    json: ["internal_id"]
      </code></pre>
    </div>

    <p class="slide-hint fade-down delay-6">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.transform-block {
  margin-top: 2.2rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.8rem;
  border-radius: 18px;
  width: 75%;
  backdrop-filter: blur(6px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
}

.transform-title {
  font-size: 2rem;
  margin-bottom: 0.6rem;
}

.transform-desc {
  margin-bottom: 1rem;
  opacity: 0.9;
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

h3 {
  margin-bottom: 0.4rem;
  opacity: 0.9;
}

pre {
  background: rgba(0, 0, 0, 0.25);
  padding: 1rem;
  border-radius: 10px;
  font-size: 0.92rem;
  color: #d6fff3;
}

/* plugin code full width */
.plugin-code {
  margin-top: 1.2rem;
  font-size: 0.9rem;
}

/* animations */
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

<template>
  <div class="slide-base slide-odd">
    <h1 class="slide-title fade-down">Extensibilidad de APISIX</h1>
    <p class="slide-sub fade-down delay-1">Plugins en JavaScript • Python • Go • Rust</p>

    <div class="ext-block fade-up delay-2">
      <h2 class="ext-title">🧩 ¿Por qué APISIX es tan flexible?</h2>
      <p class="ext-desc">
        APISIX es uno de los gateways más extensibles del mundo: puedes crear plugins que corren
        dentro del gateway, *sin recompilar APISIX*, usando tu lenguaje favorito.
      </p>
    </div>

    <!-- JavaScript -->
    <div class="ext-block fade-up delay-3">
      <h2 class="ext-title">🟨 Plugin en JavaScript</h2>
      <p class="ext-desc">
        Ideal para equipos con stack Node.js. Rápido de escribir, fácil de testear.
      </p>

      <pre class="code-box"><code>
// JS Hook - modifica el header
export default function (ctx) {
  ctx.response.headers["X-Powered-By"] = "APISIX-JS";
}
      </code></pre>

      <pre class="plugin-conf"><code>
js-logger:
  file: /apisix/plugins/custom.js
      </code></pre>
    </div>

    <!-- Python -->
    <div class="ext-block fade-up delay-4">
      <h2 class="ext-title">🐍 Plugin en Python</h2>
      <p class="ext-desc">Perfecto para machine learning, reglas avanzadas y análisis dinámico.</p>

      <pre class="code-box"><code>
def rewrite(conf, ctx):
  ctx.var["new_uri"] = "/v2/user/" + ctx.var.user_id
      </code></pre>

      <pre class="plugin-conf"><code>
ext-plugin-pre-req:
  conf:
    - name: python-plugin
      file: user_rewrite.py
      </code></pre>
    </div>

    <!-- Go -->
    <div class="ext-block fade-up delay-5">
      <h2 class="ext-title">💙 Plugin en Go</h2>
      <p class="ext-desc">
        Plugins compilados de alto rendimiento. La mejor opción para cargas críticas y baja
        latencia.
      </p>

      <pre class="code-box"><code>
func Rewrite(conf interface{}, ctx api.Context) {
  ctx.AddHeader("x-go-plugin", "enabled")
}
      </code></pre>

      <pre class="plugin-conf"><code>
external-plugin:
  cmd: ["/usr/local/bin/go-plugin"]
      </code></pre>
    </div>

    <!-- Rust -->
    <div class="ext-block fade-up delay-6">
      <h2 class="ext-title">🦀 Plugin en Rust</h2>
      <p class="ext-desc">Máxima seguridad y performance usando WebAssembly.</p>

      <pre class="code-box"><code>
fn on_request(ctx: &mut Context) {
    ctx.add_header("x-rust", "wasm-power");
}
      </code></pre>

      <pre class="plugin-conf"><code>
wasm:
  code:
    file: plugins/rust.wasm
      </code></pre>
    </div>

    <!-- Final hint -->
    <p class="slide-hint fade-down delay-7">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.ext-block {
  margin-top: 1.8rem;
  background: rgba(255, 255, 255, 0.12);
  padding: 1.6rem;
  border-radius: 16px;
  width: 76%;
  backdrop-filter: blur(6px);
  color: #fff;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
}

.ext-title {
  font-size: 1.9rem;
  margin-bottom: 0.4rem;
}

.ext-desc {
  opacity: 0.95;
  margin-bottom: 1rem;
}

/* code boxes */
.code-box,
.plugin-conf {
  background: rgba(0, 0, 0, 0.35);
  padding: 1rem;
  border-radius: 10px;
  font-family: monospace;
  margin-bottom: 1rem;
  font-size: 0.92rem;
  color: #d6fff3;
}

/* Animations */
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
  animation-delay: 0.15s;
}
.delay-2 {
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

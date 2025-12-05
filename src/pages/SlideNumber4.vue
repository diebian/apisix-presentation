<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title">Comparativa de API Gateways</h1>

    <p class="slide-sub">APISIX frente a Kong, KrakenD y NGINX — comparativa técnica real.</p>

    <div class="table-wrapper">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Característica</th>
            <th>APISIX</th>
            <th>Kong</th>
            <th>KrakenD</th>
            <th>NGINX</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Performance</td>
            <td>⭐⭐⭐⭐⭐ (LuaJIT)</td>
            <td>⭐⭐⭐⭐</td>
            <td>⭐⭐⭐⭐⭐</td>
            <td>⭐⭐⭐</td>
          </tr>

          <tr>
            <td>Extensibilidad</td>
            <td>Plugins en Lua, JS, Go, Python, Rust, Java</td>
            <td>Lua + Go (limitado)</td>
            <td>Limitado</td>
            <td>Plugins pagos</td>
          </tr>

          <tr>
            <td>Configuración dinámica</td>
            <td>Hot Reload REAL sin reinicios</td>
            <td>Parcial</td>
            <td>No</td>
            <td>No</td>
          </tr>

          <tr>
            <td>Dashboard</td>
            <td>Completo y open source</td>
            <td>Básico (CE)</td>
            <td>No tiene</td>
            <td>Muy básico</td>
          </tr>

          <tr>
            <td>Integración Kubernetes</td>
            <td>Ingress Controller nativo</td>
            <td>Bueno</td>
            <td>Básico</td>
            <td>Manual</td>
          </tr>

          <tr>
            <td>Licencia</td>
            <td>Apache 2.0</td>
            <td>Complicada</td>
            <td>Apache 2.0</td>
            <td>Propietario/mixto</td>
          </tr>

          <tr>
            <td>Plugins disponibles</td>
            <td>70+</td>
            <td>60+</td>
            <td>Pocos</td>
            <td>Limitado</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="slide-hint">Presiona ← o → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
/* sin estilos locales, pero dejo estructura mínima para que no explote */

.table-wrapper {
  max-width: 1100px;
  width: 100%;
  margin-top: 2rem;
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 1.2rem;
}

.compare-table th,
.compare-table td {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
}

.compare-table th {
  font-size: 1.3rem;
  font-weight: bold;
  text-transform: uppercase;
}
</style>

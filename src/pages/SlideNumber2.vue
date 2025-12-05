<template>
  <div class="slide-base slide-even">
    <h1 class="slide-title">¿Qué pasa si NO usas un API Gateway?</h1>

    <p class="slide-sub">
      Sin un gateway, cada microservicio debe resolver problemas que deberían ser centralizados.
    </p>

    <ul class="slide-list">
      <li>Duplicación de lógica (auth, rate limit, logs, CORS, tokens)</li>
      <li>Falta de gobierno sobre las APIs</li>
      <li>Incremento del acoplamiento entre frontend y servicios</li>
      <li>Dificultad para versionar o hacer migraciones</li>
      <li>Más puntos de fallo y mayor costo operativo</li>
      <li>No hay observabilidad unificada ni control del tráfico</li>
    </ul>

    <p class="slide-hint">Presiona ← o → para navegar</p>
  </div>
</template>

<script setup lang="ts">
/* Nada aquí. Navegación centralizada en MainLayout.vue */
</script>

<style scoped>
/* No styles — usando slides.css */
</style>

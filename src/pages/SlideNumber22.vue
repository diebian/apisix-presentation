<template>
  <div class="slide-base slide-odd full-center">
    <div class="meme-box fade-up delay-1">
      <img
        src="https://i.makeagif.com/media/11-28-2018/FNaumx.gif"
        alt="Abuelo Simpson ya pela la maldita naranja"
        class="meme-img"
      />
    </div>
    <p class="slide-sub fade-up delay-2">“YA ARRANCA EL MALDITO API GATEWAY!”</p>

    <h1 class="slide-title fade-down">Gracias!</h1>

    <p class="slide-hint fade-down delay-3">← → para navegar</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.full-center {
  display: flex;
  flex-direction: column;
  justify-content: center; /* Centra vertical */
  align-items: center; /* Centra horizontal */
  height: 100vh; /* Ocupa toda la pantalla */
}

.meme-box {
  margin: 1.5rem 0;
  display: flex;
  justify-content: center;
}

.meme-img {
  width: 480px;
  max-width: 85%;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
}
</style>

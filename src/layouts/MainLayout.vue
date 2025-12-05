<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container class="no-padding">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// Rutas explícitamente tipadas
const slides: readonly string[] = [
  '/',
  '/slide-1',
  '/slide-2',
  '/slide-3',
  '/slide-4',
  '/slide-5',
  '/slide-6',
  '/slide-7',
  '/slide-8',
  '/slide-9',
  '/slide-10',
  '/slide-11',
  '/slide-12',
  '/slide-13',
  '/slide-14',
  '/slide-15',
  '/slide-16',
  '/slide-17',
  '/slide-18',
  '/slide-19',
  '/slide-20',
  '/slide-21',
  '/slide-22',
];

const goNext = () => {
  const index = slides.indexOf(router.currentRoute.value.path);
  const target = slides[index + 1];
  if (target) {
    void router.push(target);
  }
};

const goPrev = () => {
  const index = slides.indexOf(router.currentRoute.value.path);
  const target = slides[index - 1];
  if (target) {
    void router.push(target);
  }
};

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight') goNext();
  if (e.key === 'ArrowLeft') goPrev();
};

onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>

<style>
.no-padding {
  padding: 0 !important;
}
</style>

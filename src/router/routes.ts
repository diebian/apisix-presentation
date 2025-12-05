import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/PresentationPage.vue') },
      {
        path: 'slide-1',
        component: () => import('pages/SlideNumber1.vue'),
      },
      {
        path: 'slide-2',
        component: () => import('pages/SlideNumber2.vue'),
      },
      {
        path: 'slide-3',
        component: () => import('pages/SlideNumber3.vue'),
      },
      {
        path: 'slide-4',
        component: () => import('pages/SlideNumber4.vue'),
      },
      {
        path: 'slide-5',
        component: () => import('pages/SlideNumber5.vue'),
      },
      { path: 'slide-6', component: () => import('pages/SlideNumber6.vue') },
      { path: 'slide-7', component: () => import('pages/SlideNumber7.vue') },
      { path: 'slide-8', component: () => import('pages/SlideNumber8.vue') },
      { path: 'slide-9', component: () => import('pages/SlideNumber9.vue') },
      { path: 'slide-10', component: () => import('pages/SlideNumber10.vue') },
      { path: 'slide-11', component: () => import('pages/SlideNumber11.vue') },
      { path: 'slide-12', component: () => import('pages/SlideNumber12.vue') },
      { path: 'slide-13', component: () => import('pages/SlideNumber13.vue') },
      { path: 'slide-14', component: () => import('pages/SlideNumber14.vue') },
      { path: 'slide-15', component: () => import('pages/SlideNumber15.vue') },
      { path: 'slide-16', component: () => import('pages/SlideNumber16.vue') },
      { path: 'slide-17', component: () => import('pages/SlideNumber17.vue') },
      { path: 'slide-18', component: () => import('pages/SlideNumber18.vue') },
      { path: 'slide-19', component: () => import('pages/SlideNumber19.vue') },
      { path: 'slide-20', component: () => import('pages/SlideNumber20.vue') },
      { path: 'slide-21', component: () => import('pages/SlideNumber21.vue') },
      { path: 'slide-22', component: () => import('pages/SlideNumber22.vue') },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;

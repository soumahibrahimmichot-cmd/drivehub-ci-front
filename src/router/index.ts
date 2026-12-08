import { createRouter, createWebHistory } from 'vue-router'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/Home.vue'),
    },
    {
      path: '/vente',
      name: 'vente.catalogue',
      component: () => import('@/pages/vente/Catalogue.vue'),
    },
    {
      path: '/vente/:slug',
      name: 'vente.show',
      component: () => import('@/pages/vente/Show.vue'),
    },
    {
      path: '/location',
      name: 'location.catalogue',
      component: () => import('@/pages/location/Catalogue.vue'),
    },
    {
      path: '/location/:slug',
      name: 'location.show',
      component: () => import('@/pages/location/Show.vue'),
    },
    {
      path: '/a-propos',
      name: 'a-propos',
      component: () => import('@/pages/APropos.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('@/pages/Contact.vue'),
    },
    {
      path: '/notre-politique',
      name: 'notre-politique',
      component: () => import('@/pages/legal/NotrePolitique.vue'),
    },
    {
      path: '/politique-de-confidentialite',
      name: 'politique-confidentialite',
      component: () => import('@/pages/legal/PolitiqueConfidentialite.vue'),
    },
    {
      path: '/politique-de-cookies',
      name: 'politique-cookies',
      component: () => import('@/pages/legal/PolitiqueCookies.vue'),
    },
    {
      path: '/mentions-legales',
      name: 'mentions-legales',
      component: () => import('@/pages/legal/MentionsLegales.vue'),
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router

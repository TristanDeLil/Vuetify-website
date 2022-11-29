import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import GithubProfileView from '@/views/GithubProfileView.vue'
import ToDoView from '@/views/ToDoView.vue'
import FunnyCaptchaView from '@/views/FunnyCaptchaView.vue'
import ProgressBarView from '@/views/ProgressBarView.vue'
import chuckView from '@/views/chuckView.vue'
import TreeListingView from '@/views/TreeListingView.vue'
import TreeView from '@/views/TreeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/chuck',
      name: 'chuck',
      component: chuckView
    },
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/github',
      name: 'github',
      component: GithubProfileView
    },
    {
      path: '/todo',
      name: 'todo',
      component: ToDoView
    },
    {
      path: '/funnycaptcha',
      name: 'funnycaptcha',
      component: FunnyCaptchaView
    },
    {
      path: '/progressbar',
      name: 'progressbar',
      component: ProgressBarView
    },
    {
      path: '/treelisting',
      name: 'treelisting',
      component: TreeListingView
    },
    {
      path: '/tree/:id',
      name: 'tree',
      component: TreeView
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue')
    }
  ]
})

export default router

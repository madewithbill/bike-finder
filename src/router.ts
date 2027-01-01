import { createWebHistory, createRouter } from 'vue-router'
import { supabase } from './utils/supabaseClient.ts'

import HomeView from './views/HomeView.vue'
import LoginView from './views/LoginView.vue'
import ForgotPasswordView from './views/ForgotPasswordView.vue'
import UpdatePasswordView from './views/UpdatePasswordView.vue'
import ManageBikesView from './views/ManageBikesView.vue'
import NotFound from './views/NotFound.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/admin/', redirect: { name: 'manage' } },
  { path: '/admin/login', name: 'login', component: LoginView },
  { path: '/admin/forgot-password', name: 'forgotPassword', component: ForgotPasswordView },
  { path: '/admin/update-password', name: 'updatePassword', component: UpdatePasswordView },
  { path: '/admin/manage', name: 'manage', component: ManageBikesView },
  { path: '/:pathMatch(.*)*', name: 'notFound', component: NotFound },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, from) => {
  const {
    data: { user },
  } = await supabase.auth.getUser()
  const isAuthenticated = user?.role === 'authenticated'

  // Supabase strips the session tokens from the URL once it has read them, but
  // the router would write them back from the location it captured on load
  if (isAuthenticated && to.hash.includes('access_token=')) {
    return { path: to.path, query: to.query, hash: '', replace: true }
  }

  // Without a session, the reset link was invalid or expired
  if (!isAuthenticated && to.name === 'updatePassword') {
    return { name: 'forgotPassword', query: { invalidLink: 'true' } }
  }

  if (
    // make sure the user is authenticated
    !isAuthenticated &&
    // Avoid an infinite redirect
    to.name !== 'login' &&
    to.name !== 'forgotPassword' &&
    // Allow nav to home
    to.path !== '/'
  ) {
    // redirect the user to the login page
    return { name: 'login' }
  }
})

export default router

/**
 * Application Entry Point
 * -----------------------
 * This file is responsible for initializing the application,
 * loading the authentication state, and redirecting users
 * to the appropriate page based on their authentication status
 * and role.
 *
 * Routing Rules:
 * - Unauthenticated users are redirected to the login page.
 * - Managers are redirected to the manager dashboard.
 * - Collaborators are redirected to the collaborator dashboard.
 */

import './style.css'
import { authStore } from './components/store/authStore.js'
import { navigateTo } from './components/router/router.js'

/**
 * Loads persisted authentication data
 * from local storage or another persistence layer.
 */
authStore.loadData()

/**
 * Checks whether a user is currently authenticated.
 */
if (authStore.isLoged) {
  /**
   * Retrieves the authenticated user's role.
   *
   * Possible values:
   * - manager
   * - collaborator
   */
  const role = authStore.user.role

  /**
   * Redirect managers to the manager dashboard.
   */
  if (role === 'manager') {
    navigateTo('/manager')
  }
  /**
   * Redirect collaborators to their dashboard.
   */
  else {
    navigateTo('/collaborator')
  }
}
/**
 * Redirect unauthenticated users
 * to the login page.
 */
else {
  navigateTo('/login')
}
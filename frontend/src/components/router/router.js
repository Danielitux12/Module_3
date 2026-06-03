/**
 * Router Module
 * -------------
 * This module handles client-side navigation using the
 * History API and controls access to protected routes.
 *
 * Features:
 * - Route registration.
 * - Navigation between pages.
 * - Protected route validation.
 * - 404 page handling.
 * - Browser history support.
 */

// Import page components
import { loginPage } from '../views/loginPage.js'
import { collaboratorPage } from '../views/collaboratorPage.js'
import { managerPage } from '../views/managerPage.js'
import { authStore } from '../store/authStore.js'

/**
 * Loads persisted authentication data
 * before routing starts.
 */
authStore.loadData()

/**
 * Sets the initial route to the login page
 * when the application is loaded.
 */
window.history.pushState({}, '', '/login')
window.dispatchEvent(new PopStateEvent('popstate'))

/**
 * Application route definitions.
 *
 * Properties:
 * - path: URL path.
 * - component: Function responsible for rendering the page.
 * - protected: Indicates whether authentication is required.
 *
 * @type {Array<{
 *   path: string,
 *   component: Function,
 *   protected: boolean
 * }>}
 */
export const routes = [
  { path: '/login', component: loginPage, protected: false },
  { path: '/manager', component: managerPage, protected: true },
  { path: '/collaborator', component: collaboratorPage, protected: true }
]

/**
 * Resolves the current URL and renders
 * the corresponding page component.
 *
 * Routing Flow:
 * 1. Get current path.
 * 2. Search for a matching route.
 * 3. Display 404 page if route does not exist.
 * 4. Validate protected routes.
 * 5. Render the selected component.
 *
 * @returns {void}
 */
export function navigate() {
  /**
   * Current browser URL path.
   * @type {string}
   */
  const path = window.location.pathname

  console.log('Navigating to:', path)
  console.log('isLogged:', authStore.isLogged)

  /**
   * Route that matches the current path.
   */
  const route = routes.find(r => r.path === path)

  console.log('Route found:', route)

  /**
   * Main application container.
   */
  const app = document.getElementById('app')

  /**
   * Displays a 404 page when
   * the requested route does not exist.
   */
  if (!route) {
    app.innerHTML = '<h1>404 - Page not found</h1>'
    return
  }

  /**
   * Redirects unauthenticated users
   * to the login page when attempting
   * to access a protected route.
   */
  if (route.protected && !authStore.isLogged) {
    window.history.pushState({}, '', '/login')
    loginPage()
    return
  }

  /**
   * Renders the route component.
   */
  route.component()
}

/**
 * Listens for browser navigation events
 * such as back and forward button clicks.
 */
window.addEventListener('popstate', navigate)

/**
 * Performs the initial route resolution
 * when the application starts.
 */
navigate()

/**
 * Navigates programmatically to a new route.
 *
 * Updates browser history and renders
 * the corresponding page.
 *
 * @param {string} path - Destination route path.
 *
 * @example
 * navigateTo('/manager')
 * navigateTo('/login')
 */
export function navigateTo(path) {
  window.history.pushState({}, '', path)
  navigate()
}
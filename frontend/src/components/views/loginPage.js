/**
 * Login Page Module
 * -----------------
 * This module renders the login page and handles
 * user authentication.
 *
 * Features:
 * - User login form.
 * - Authentication validation.
 * - Error message display.
 * - Role-based redirection.
 *
 * Dependencies:
 * - loginUser
 * - authStore
 * - navigateTo
 */

import { loginUser } from '../services/authService.js'
import { authStore } from '../store/authStore.js'
import { navigateTo } from '../router/router.js'

/**
 * Renders the login page and initializes
 * the authentication process.
 *
 * @returns {void}
 */
export function loginPage() {
  document.getElementById('app').innerHTML = `
    <form class="border border-gray-300 rounded-lg p-6 w-80 mx-auto mt-20">

      <!-- Form Title -->
      <h2 class="text-xl font-semibold text-center mb-6">
        Iniciar sesión
      </h2>

      <!-- Email Field -->
      <div class="mb-4">
        <label
          for="email"
          class="block text-sm text-gray-700 mb-1">
          Correo electrónico
        </label>

        <input
          type="email"
          id="input-email"
          name="email"
          placeholder="ejemplo@correo.com"
          required
          class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
        />
      </div>

      <!-- Password Field -->
      <div class="mb-4">
        <label
          for="password"
          class="block text-sm text-gray-700 mb-1">
          Contraseña
        </label>

        <input
          type="password"
          id="input-password"
          name="password"
          placeholder="Tu contraseña"
          required
          class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"/>
      </div>

      <!-- Authentication Error Message -->
      <p
        id="error-msg"
        class="text-red-500 text-sm hidden mb-4"
      >
        Email o contraseña incorrectos
      </p>

      <!-- Login Button -->
      <button
        id="btn-login"
        type="button"
        class="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-2 rounded transition">
        Iniciar sesión
      </button>

    </form>
  `

  /**
   * Handles the login process when the user
   * clicks the login button.
   *
   * Steps:
   * 1. Retrieve form values.
   * 2. Authenticate user credentials.
   * 3. Display an error message if authentication fails.
   * 4. Store authenticated user data.
   * 5. Redirect the user based on their role.
   */
  document.getElementById('btn-login').addEventListener('click', async () => {
    /**
     * User email entered in the login form.
     * @type {string}
     */
    const email = document.getElementById('input-email').value.trim()

    /**
     * User password entered in the login form.
     * @type {string}
     */
    const password = document.getElementById('input-password').value.trim()

    /**
     * Attempts to authenticate the user.
     * Returns the user object if successful,
     * otherwise returns null or undefined.
     */
    const user = await loginUser(email, password)

    /**
     * Displays an error message if
     * authentication fails.
     */
    if (!user) {
      document.getElementById('error-msg').classList.remove('hidden')
      return
    }

    /**
     * Stores the authenticated user
     * in the application state.
     */
    authStore.onLogin(user)

    /**
     * Redirects managers to the manager dashboard.
     */
    if (user.role === 'manager') {
      navigateTo('/manager')
    }
    /**
     * Redirects collaborators to the collaborator dashboard.
     */
    else {
      navigateTo('/collaborator')
    }
  })
}
/**
 * Collaborator Page Module
 * ------------------------
 * This module renders the collaborator dashboard where users can
 * view their assigned projects and update their project status.
 *
 * Features:
 * - Display assigned projects.
 * - Update project status.
 * - User logout.
 */

import { authStore } from '../store/authStore.js'
import { navigateTo } from '../router/router.js'

/**
 * Renders the Collaborator Dashboard page.
 *
 * The page includes:
 * - A list of projects assigned to the collaborator.
 * - A status selector for each project.
 * - A logout button.
 *
 * @returns {void}
 */
export function collaboratorPage() {
  document.getElementById('app').innerHTML = `
    <div class="max-w-2xl mx-auto mt-10 px-4">

      <!-- Page Header -->
      <div class="border border-gray-300 rounded-lg p-6 mb-6">
        <h2 class="text-xl font-semibold text-gray-800">
          Mis proyectos
        </h2>
        <p class="text-sm text-gray-500 mt-1">
          Proyectos asignados a ti
        </p>
      </div>

      <!-- Projects Container -->
      <div id="projects-list" class="flex flex-col gap-4">

        <!-- Project Card -->
        <div class="border border-gray-300 rounded-lg p-6">

          <!-- Project Information -->
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-base font-semibold text-gray-800">
              Nombre del proyecto
            </h3>

            <span class="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
              En progreso
            </span>
          </div>

          <!-- Project Description -->
          <p class="text-sm text-gray-500 mb-4">
            Descripción breve del proyecto asignado.
          </p>

          <!-- Status Update Section -->
          <div class="flex items-center gap-3">

            <label
              for="status-1"
              class="text-sm text-gray-700">
              Actualizar estado:
            </label>

            <select
              id="status-1"
              class="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500">
              <option value="pending">Pendiente</option>
              <option value="in_progress">En progreso</option>
              <option value="done">Completado</option>
            </select>

            <button
              class="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-1.5 rounded transition">
              Guardar
            </button>

          </div>
        </div>
      </div>

      <!-- Logout Section -->
      <div class="mt-6 text-right">
        <button
          id="btn-logout"
          class="text-sm text-gray-400 hover:text-red-500 transition">
          Cerrar sesión
        </button>
      </div>

    </div>
  `

  /**
   * Handles user logout and redirects
   * the user to the login page.
   */
  document.getElementById('btn-logout').addEventListener('click', () => {
    authStore.onLogout(() => navigateTo('/login'))
  })
}
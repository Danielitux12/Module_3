/**
 * Manager Page Module
 * -------------------
 * This module renders the administration dashboard where managers can
 * create, view, update, and delete projects.
 *
 * Features:
 * - User logout
 * - Project creation
 * - Project listing
 * - Project editing
 * - Project deletion
 *
 * API Base URL:
 * http://localhost:3000/projects
 */

import { authStore } from '../store/authStore.js'
import { navigateTo } from '../router/router.js'

/**
 * Renders the Manager Dashboard page and initializes
 * all project management functionality.
 *
 * @returns {void}
 */
export function managerPage() {
  document.getElementById('app').innerHTML = `
    <div class="max-w-4xl mx-auto mt-10 px-4">
        <div class="border border-gray-300 rounded-lg p-6 mb-6 flex items-center justify-between">
            <div>
                <h2 class="text-xl font-semibold text-gray-800">Panel de administración</h2>
                <p class="text-sm text-gray-500 mt-1">Gestiona todos los proyectos</p>
            </div>
            <button id="btn-logout" class="text-sm text-gray-400 hover:text-red-500 transition">
              Cerrar sesión
            </button>
        </div>

        <div class="border border-gray-300 rounded-lg p-6 mb-6">
            <h3 class="text-base font-semibold text-gray-800 mb-4">Nuevo proyecto</h3>

            <div class="flex flex-col gap-3">
                <input
                  type="text"
                  id="input-name"
                  placeholder="Nombre del proyecto"
                  class="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"/>

                <input
                  type="text"
                  id="input-description"
                  placeholder="Descripción"
                  class="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"/>

                <select
                  id="input-status"
                  class="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
                    <option value="pending">Pendiente</option>
                    <option value="in_progress">En progreso</option>
                    <option value="done">Completado</option>
                </select>

                <button
                  id="btn-create"
                  class="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-2 rounded transition">
                  Crear proyecto
                </button>
            </div>
        </div>

        <div id="projects-list" class="flex flex-col gap-4"></div>
    </div>
  `

  /**
   * Handles user logout and redirects
   * to the login page.
   */
  document.getElementById('btn-logout').addEventListener('click', () => {
    authStore.onLogout(() => navigateTo('/login'))
  })

  /**
   * Retrieves all projects from the API and renders them.
   *
   * This function also attaches event listeners for:
   * - Editing projects
   * - Saving project updates
   * - Deleting projects
   *
   * @async
   * @returns {Promise<void>}
   */

  async function loadProjects() {
    const res = await fetch('http://localhost:3000/projects')
    const projects = await res.json()

    const list = document.getElementById('projects-list')

    list.innerHTML = projects.map(p => `
          <div class="border border-gray-300 rounded-lg p-6">
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-base font-semibold text-gray-800">${p.name}</h3>
              <span class="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                ${p.status}
              </span>
            </div>

            <p class="text-sm text-gray-500 mb-4">${p.description}</p>

            <!-- Hidden edit form -->
            <div id="edit-${p.id}" class="hidden flex flex-col gap-2 mb-4">
              <input
                type="text"
                id="edit-name-${p.id}"
                value="${p.name}"
                class="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"/>

              <input
                type="text"
                id="edit-desc-${p.id}"
                value="${p.description}"
                class="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"/>

              <select
                id="edit-status-${p.id}"
                class="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
                <option value="pending" ${
                  p.status === 'pending' ? 'selected' : ''}>
                  Pendiente
                </option>

                <option value="in_progress" ${
                  p.status === 'in_progress' ? 'selected' : ''}>
                  En progreso
                </option>

                <option value="done" ${
                  p.status === 'done' ? 'selected' : ''}>
                  Completado
                </option>
              </select>

              <button
                class="btn-save text-sm bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded transition"
                data-id="${p.id}">
                Guardar
              </button>
            </div>

            <div class="flex gap-2">
              <button
                class="btn-edit text-sm border border-gray-300 px-3 py-1.5 rounded hover:bg-gray-50 transition"
                data-id="${p.id}">
                Editar
              </button>

              <button
                class="btn-delete text-sm border border-red-300 text-red-500 px-3 py-1.5 rounded hover:bg-red-50 transition"
                data-id="${p.id}">
                Eliminar
              </button>
            </div>
          </div>
        `
      )
      .join('')

    /**
     * Toggles visibility of the edit form
     * for a selected project.
     */
    document.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id

        document
          .getElementById(`edit-${id}`)
          .classList.toggle('hidden')
      })
    })

    /**
     * Saves project modifications by sending
     * a PATCH request to the API.
     */
    document.querySelectorAll('.btn-save').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id

        const name = document
          .getElementById(`edit-name-${id}`)
          .value
          .trim()

        const description = document
          .getElementById(`edit-desc-${id}`)
          .value
          .trim()

        const status = document
          .getElementById(`edit-status-${id}`)
          .value

        await fetch(`http://localhost:3000/projects/${id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            description,
            status
          })
        })

        // Refresh project list after update.
        loadProjects()
      })
    })

    /**
     * Deletes a project from the database
     * and refreshes the list afterwards.
     */
    document.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id

        await fetch(`http://localhost:3000/projects/${id}`, {
          method: 'DELETE'
        })

        loadProjects()
      })
    })
  }

  /**
   * Creates a new project using form data.
   *
   * Validation:
   * - Name is required.
   * - Description is required.
   *
   * After successful creation:
   * - Clears the form fields.
   * - Reloads the projects list.
   */
  document.getElementById('btn-create').addEventListener('click', async () => {
    const name = document
      .getElementById('input-name')
      .value
      .trim()

    const description = document
      .getElementById('input-description')
      .value
      .trim()

    const status = document
      .getElementById('input-status')
      .value

    // Prevent empty project creation.
    if (!name || !description) return

    await fetch('http://localhost:3000/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        description,
        status
      })
    })

    // Clear form fields after successful creation.
    document.getElementById('input-name').value = ''
    document.getElementById('input-description').value = ''

    // Refresh project list.
    loadProjects()
  })

  /**
   * Initial project loading when the page is rendered.
   */
  loadProjects()
}
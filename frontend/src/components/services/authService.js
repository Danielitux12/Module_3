/**
 * Authentication Service
 * ----------------------
 * This module provides authentication-related functionality.
 *
 * Responsibilities:
 * - Retrieve users from the API.
 * - Validate user credentials.
 * - Return the authenticated user when credentials are valid.
 *
 * API Endpoint:
 * - http://localhost:3000/users
 */

/**
 * Base URL for the users resource.
 *
 * @constant {string}
 */
const urlUsers = 'http://localhost:3000/users'

/**
 * Authenticates a user using their email and password.
 *
 * The function retrieves all users from the API and searches
 * for a user whose email and password match the provided credentials.
 *
 * @async
 * @param {string} email - User email address.
 * @param {string} password - User password.
 *
 * @returns {Promise<Object|null>}
 * Returns the authenticated user object if credentials are valid;
 * otherwise returns null.
 *
 * @example
 * const user = await loginUser(
 *   'john@example.com',
 *   '123456'
 * )
 *
 * if (user) {
 *   console.log('Login successful')
 * } else {
 *   console.log('Invalid credentials')
 * }
 */
export async function loginUser(email, password) {
  /**
   * Fetches the complete list of users
   * from the backend API.
   */
  const answer = await fetch(urlUsers)

  /**
   * Converts the response body into
   * a JavaScript array of users.
   */
  const users = await answer.json()

  /**
   * Searches for a user whose email and password
   * match the provided credentials.
   */
  const user = users.find(
    u => u.email === email && u.password === password
  )

  /**
   * Returns the authenticated user if found.
   * Otherwise, returns null.
   */
  return user || null
}
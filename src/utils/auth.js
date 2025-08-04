/**
 * Authentication utilities for managing user data in localStorage
 * This handles user registration, login validation, and session management
 */

// Key used to store user data in localStorage
const USERS_KEY = "productStore_users";
const CURRENT_USER_KEY = "productStore_currentUser";

/**
 * Get all registered users from localStorage
 * @returns {Array} Array of user objects
 */
export const getUsers = () => {
  try {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error("Error getting users from localStorage:", error);
    return [];
  }
};

/**
 * Save a new user to localStorage
 * @param {Object} userData - User data object
 * @param {string} userData.firstName - User's first name
 * @param {string} userData.lastName - User's last name
 * @param {string} userData.phone - User's phone number
 * @param {string} userData.email - User's email address
 * @param {string} userData.password - User's password
 * @returns {boolean} Success status
 */
export const saveUser = (userData) => {
  try {
    const users = getUsers();

    // Check if user already exists
    const existingUser = users.find((user) => user.email === userData.email);
    if (existingUser) {
      return { success: false, message: "User with this email already exists" };
    }

    // Add new user with ID and timestamp
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    return { success: true, message: "User registered successfully" };
  } catch (error) {
    console.error("Error saving user to localStorage:", error);
    return { success: false, message: "Failed to register user" };
  }
};

/**
 * Validate user login credentials
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Object} Validation result with user data if successful
 */
export const validateLogin = (email, password) => {
  try {
    const users = getUsers();
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      // Don't return password in the user object
      const { password: _, ...userWithoutPassword } = user;
      return { success: true, user: userWithoutPassword };
    }

    return { success: false, message: "Invalid email or password" };
  } catch (error) {
    console.error("Error validating login:", error);
    return { success: false, message: "Login validation failed" };
  }
};

/**
 * Save current logged-in user to localStorage
 * @param {Object} user - User object (without password)
 */
export const setCurrentUser = (user) => {
  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error("Error setting current user:", error);
  }
};

/**
 * Get current logged-in user from localStorage
 * @returns {Object|null} Current user object or null if not logged in
 */
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
};

/**
 * Log out current user by removing from localStorage
 */
export const logout = () => {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
  } catch (error) {
    console.error("Error logging out:", error);
  }
};

/**
 * Check if user is currently logged in
 * @returns {boolean} True if user is logged in
 */
export const isLoggedIn = () => {
  return getCurrentUser() !== null;
};

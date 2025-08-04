/**
 * Form validation utilities
 * Contains functions to validate user input for signup and login forms
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if email is valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number (basic validation)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if phone is valid
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^[\+]?[0-9\-\s\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with success status and message
 */
export const validatePassword = (password) => {
  if (password.length < 6) {
    return {
      success: false,
      message: "Password must be at least 6 characters long",
    };
  }
  return { success: true, message: "Password is valid" };
};

/**
 * Validate signup form data
 * @param {Object} formData - Form data to validate
 * @returns {Object} Validation result with errors array
 */
export const validateSignupForm = (formData) => {
  const errors = [];

  // Check required fields
  if (!formData.firstName.trim()) {
    errors.push("First name is required");
  }

  if (!formData.lastName.trim()) {
    errors.push("Last name is required");
  }

  if (!formData.email.trim()) {
    errors.push("Email is required");
  } else if (!isValidEmail(formData.email)) {
    errors.push("Please enter a valid email address");
  }

  if (!formData.phone.trim()) {
    errors.push("Phone number is required");
  } else if (!isValidPhone(formData.phone)) {
    errors.push("Please enter a valid phone number");
  }

  if (!formData.password) {
    errors.push("Password is required");
  } else {
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.success) {
      errors.push(passwordValidation.message);
    }
  }

  if (!formData.confirmPassword) {
    errors.push("Please confirm your password");
  } else if (formData.password !== formData.confirmPassword) {
    errors.push("Password and confirm password do not match");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Validate login form data
 * @param {Object} formData - Form data to validate
 * @returns {Object} Validation result with errors array
 */
export const validateLoginForm = (formData) => {
  const errors = [];

  if (!formData.email.trim()) {
    errors.push("Email is required");
  } else if (!isValidEmail(formData.email)) {
    errors.push("Please enter a valid email address");
  }

  if (!formData.password) {
    errors.push("Password is required");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

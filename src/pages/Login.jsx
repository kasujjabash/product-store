import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { validateLogin, setCurrentUser } from '../utils/auth';
import { validateLoginForm } from '../utils/validation';

/**
 * Login Component
 * Allows existing users to log in with email and password
 * Validates credentials against localStorage data
 */
function Login() {
  const navigate = useNavigate();
  
  // Form state - stores user input
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  // UI state for loading and error handling
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handle input changes and update form state
   * @param {Event} e - Input change event
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors when user starts typing
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  /**
   * Handle form submission
   * Validates credentials and logs user in if valid
   * @param {Event} e - Form submit event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors([]);

    // Validate form data
    const validation = validateLoginForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setIsLoading(false);
      return;
    }

    // Validate login credentials
    const loginResult = validateLogin(formData.email, formData.password);
    
    if (loginResult.success) {
      // Save user session and redirect to products page
      setCurrentUser(loginResult.user);
      navigate('/');
    } else {
      setErrors([loginResult.message]);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Welcome Back</h2>
        <p>Login to your account</p>

        {/* Error Messages */}
        {errors.length > 0 && (
          <div className="error-messages">
            {errors.map((error, index) => (
              <div key={index} className="error-message">
                {error}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              disabled={isLoading}
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              disabled={isLoading}
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="auth-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Logging In...' : 'Login'}
          </button>
        </form>

        {/* Link to Signup */}
        <div className="auth-link">
          Don't have an account? <Link to="/signup">Sign up here</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

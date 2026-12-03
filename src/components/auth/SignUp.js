import React, { useState } from 'react';
import InputField from '../common/InputField';
import LoadingSpinner from '../common/LoadingSpinner';
import Toast from '../common/Toast';
import { 
  validateName, 
  validateUsername, 
  validateEmail, 
  validatePhone, 
  validatePassword,
  getValidationErrorMessage 
} from '../../utils/validation';

const SignUp = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate each field using utility functions
    const nameError = getValidationErrorMessage('name', formData.name);
    if (nameError) newErrors.name = nameError;

    const usernameError = getValidationErrorMessage('username', formData.username);
    if (usernameError) newErrors.username = usernameError;

    const emailError = getValidationErrorMessage('email', formData.email);
    if (emailError) newErrors.email = emailError;

    const phoneError = getValidationErrorMessage('phone', formData.phone);
    if (phoneError) newErrors.phone = phoneError;

    const passwordError = getValidationErrorMessage('password', formData.password, { username: formData.username });
    if (passwordError) newErrors.password = passwordError;

    const confirmPasswordError = getValidationErrorMessage('confirmPassword', formData.confirmPassword, { password: formData.password });
    if (confirmPasswordError) newErrors.confirmPassword = confirmPasswordError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (validateForm()) {
      setLoading(true);
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setToast({ message: 'Account created successfully!', type: 'success' });
        
        // Switch to login after delay
        setTimeout(() => {
          onSwitchToLogin();
        }, 2000);
        
      } catch (error) {
        setToast({ message: 'Registration failed. Please try again.', type: 'error' });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 flex items-center justify-center p-4">
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
      
      <div className="w-full max-w-4xl animate-fade-in">
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white text-center py-8 rounded-t-lg shadow-lg">
          <h1 className="text-3xl font-bold">Create Account</h1>
          <p className="text-teal-100 mt-2">Join us today</p>
        </div>
        
        <div className="bg-white p-8 rounded-b-lg shadow-lg">
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                type="text"
                label="FULL NAME"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                error={errors.name}
                disabled={loading}
              />

              <InputField
                type="text"
                label="USERNAME"
                placeholder="Choose a username"
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                error={errors.username}
                disabled={loading}
              />

              <InputField
                type="email"
                label="EMAIL ADDRESS"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={errors.email}
                disabled={loading}
              />

              <InputField
                type="tel"
                label="PHONE NUMBER"
                placeholder="+1234567890"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                error={errors.phone}
                disabled={loading}
              />

              <InputField
                type="password"
                label="PASSWORD"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                error={errors.password}
                showPassword={showPassword}
                togglePassword={() => setShowPassword(!showPassword)}
                disabled={loading}
              />

              <InputField
                type="confirmPassword"
                label="CONFIRM PASSWORD"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
                showPassword={showConfirmPassword}
                togglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={loading}
              />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0">
              <button
                type="button"
                onClick={onSwitchToLogin}
                disabled={loading}
                className="text-teal-600 hover:text-teal-700 font-medium underline transition-colors disabled:opacity-50"
              >
                ← Already have an account?
              </button>
              
              <button
                type="button"
                onClick={handleSignUp}
                disabled={loading}
                className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-8 py-3 rounded-lg font-medium hover:from-teal-700 hover:to-teal-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading && <LoadingSpinner />}
                <span>{loading ? 'Creating Account...' : 'CREATE ACCOUNT'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
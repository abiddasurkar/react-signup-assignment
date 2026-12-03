import React, { useState } from 'react';
import InputField from '../common/InputField';
import LoadingSpinner from '../common/LoadingSpinner';
import Toast from '../common/Toast';
import { validateUsername, validatePassword } from '../../utils/validation';

const Login = ({ onSwitchToSignUp }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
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

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (!validateUsername(formData.username)) {
      newErrors.username = 'Username must be at least 3 characters with alphanumeric and special characters only';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters with alphanumeric and special characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (validateForm()) {
      setLoading(true);
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setToast({ message: 'Login successful!', type: 'success' });
        
        // Clear form after successful login
        setTimeout(() => {
          setFormData({ username: '', password: '' });
        }, 2000);
        
      } catch (error) {
        setToast({ message: 'Login failed. Please try again.', type: 'error' });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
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
      
      <div className="w-full max-w-md animate-fade-in">
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white text-center py-8 rounded-t-lg shadow-lg">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-teal-100 mt-2">Sign in to your account</p>
        </div>
        
        <div className="bg-white p-8 rounded-b-lg shadow-lg">
          <div onKeyPress={handleKeyPress}>
            <InputField
              type="text"
              label="USERNAME"
              placeholder="Enter your username"
              value={formData.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              error={errors.username}
              disabled={loading}
            />

            <InputField
              type="password"
              label="PASSWORD"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              error={errors.password}
              showPassword={showPassword}
              togglePassword={() => setShowPassword(!showPassword)}
              disabled={loading}
            />

            <button
              type="button"
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white py-3 rounded-lg font-medium hover:from-teal-700 hover:to-teal-800 transition-all duration-200 mb-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading && <LoadingSpinner />}
              <span>{loading ? 'Signing In...' : 'SIGN IN'}</span>
            </button>

            <div className="text-center">
              <span className="text-gray-600">Don't have an account? </span>
              <button
                type="button"
                onClick={onSwitchToSignUp}
                disabled={loading}
                className="text-teal-600 hover:text-teal-700 font-medium underline transition-colors disabled:opacity-50"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
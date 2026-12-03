import React from 'react';

const InputField = ({ 
  type = 'text', 
  placeholder = '', 
  value = '', 
  onChange, 
  error = '', 
  showPassword = false, 
  togglePassword,
  label = '',
  required = true,
  disabled = false,
  className = ''
}) => {
  const isPasswordField = type === 'password' || type === 'confirmPassword';
  
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="text-gray-700 text-sm font-medium mb-2 block">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      <div className="relative">
        <input
          type={showPassword ? 'text' : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`w-full px-3 py-3 border-2 rounded-lg ${
            error 
              ? 'border-red-500 bg-red-50' 
              : 'border-gray-300 bg-gray-50 focus:border-teal-600 focus:bg-white'
          } focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
        />
        
        {isPasswordField && (
          <button
            type="button"
            onClick={togglePassword}
            disabled={disabled}
            className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      
      {error && (
        <div className="mt-1 flex items-start space-x-1">
          <span className="text-red-500 text-xs mt-0.5">⚠</span>
          <p className="text-red-500 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default InputField;
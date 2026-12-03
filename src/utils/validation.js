// Validation utility functions

export const validateName = (name) => {
  const nameRegex = /^[A-Za-z\s]+$/;
  return nameRegex.test(name) && name.trim().length > 0;
};

export const validateUsername = (username) => {
  const usernameRegex = /^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;
  return usernameRegex.test(username) && username.length >= 3;
};

export const validatePassword = (password, username = '') => {
  const passwordRegex = /^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;
  return passwordRegex.test(password) && 
         password.length >= 6 && 
         password !== username;
};

export const validateEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^\+[1-9]\d{1,14}$/;
  return phoneRegex.test(phone) && phone.length >= 10;
};

// Validation error messages
export const getValidationErrorMessage = (field, value, extraData = {}) => {
  switch (field) {
    case 'name':
      if (!value.trim()) return 'Name is required';
      if (!validateName(value)) return 'Name should contain only alphabets and spaces';
      break;
    
    case 'username':
      if (!value.trim()) return 'Username is required';
      if (!validateUsername(value)) return 'Username must be at least 3 characters with alphanumeric and special characters only';
      break;
    
    case 'email':
      if (!value.trim()) return 'Email is required';
      if (!validateEmail(value)) return 'Please enter a valid email address (e.g., user@gmail.com)';
      break;
    
    case 'phone':
      if (!value.trim()) return 'Phone number is required';
      if (!validatePhone(value)) return 'Please enter a valid phone number with country code (e.g., +1234567890)';
      break;
    
    case 'password':
      if (!value.trim()) return 'Password is required';
      if (value === extraData.username) return 'Password should not be same as username';
      if (!validatePassword(value, extraData.username)) return 'Password must be at least 6 characters with alphanumeric and special characters';
      break;
    
    case 'confirmPassword':
      if (!value.trim()) return 'Please confirm your password';
      if (value !== extraData.password) return 'Passwords do not match';
      break;
    
    default:
      return '';
  }
  return '';
};
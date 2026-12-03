# Login & Sign-Up React Application

A modern, responsive React application with login and sign-up functionality featuring comprehensive form validation, reusable components, and clean UI design.

## Features

- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Form Validation** - Real-time validation with user-friendly error messages
- **Reusable Components** - Modular InputField component for maintainability
- **Modern UI** - Clean, professional design using Tailwind CSS
- **Navigation** - Smooth transitions between login and sign-up screens
- **Password Security** - Password visibility toggle and strength validation

##  Validation Rules

- **Name**: Only alphabets and spaces allowed
- **Username**: Alphanumeric and special characters, minimum 3 characters
- **Email**: Valid email format (Gmail-style validation)
- **Phone**: Country code + phone number format (e.g., +1234567890)
- **Password**: Minimum 6 characters, alphanumeric and special characters, cannot match username
- **Confirm Password**: Must match the original password

##  Installation & Setup

### Prerequisites
- Node.js (version 16.0.0 or higher)
- npm (version 8.0.0 or higher)

### Step-by-step Installation

1. **Clone or create the project**
   ```bash
   npx create-react-app login-signup-app
   cd login-signup-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install additional dependencies for enhanced functionality**
   ```bash
   npm install react-router-dom
   npm install -D tailwindcss postcss autoprefixer @tailwindcss/forms
   ```

4. **Initialize Tailwind CSS**
   ```bash
   npx tailwindcss init -p
   ```

5. **Replace the contents of your files**
   - Copy the provided `package.json` to your project root
   - Copy the `tailwind.config.js` configuration
   - Replace `src/App.js` with the provided React component code
   - Update `src/index.css` with Tailwind directives:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

6. **Start the development server**
   ```bash
   npm start
   ```

7. **Open your browser**
   Navigate to `http://localhost:3000` to see the application

## 📱 Usage

### Login Screen
1. Enter your username and password
2. Click "LOGIN" to authenticate
3. Click "SignUp" to navigate to registration

### Sign-Up Screen
1. Fill out all required fields:
   - Name (alphabets only)
   - Username (alphanumeric + special characters)
   - Email (valid email format)
   - Phone (with country code)
   - Password (secure format)
   - Confirm Password (must match)
2. Click "SIGN UP" to create account
3. Automatically redirected to login screen upon successful registration

## 🏗️ Project Structure

```
src/
├── App.js              # Main application component
├── components/         # Reusable components
│   └── InputField.js   # Input field with validation
├── utils/              # Utility functions
│   └── validation.js   # Validation functions
├── styles/             # CSS and styling
└── index.js            # Application entry point
```

## 🎨 Customization

### Colors
The application uses a teal color scheme. To customize:
1. Modify the `tailwind.config.js` color palette
2. Update component className properties

### Validation Rules
Edit the validation functions in the component:
- `validateName()`
- `validateUsername()`
- `validateEmail()`
- `validatePhone()`
- `validatePassword()`

### Responsive Breakpoints
Tailwind CSS breakpoints used:
- `sm`: 640px and up
- `md`: 768px and up
- `lg`: 1024px and up

## 🧪 Testing

Run tests with:
```bash
npm test
```

## 🚀 Production Build

Create a production build:
```bash
npm run build
```

Serve the production build locally:
```bash
npm run build:prod
```

## 📦 Available Scripts

- `npm start` - Start development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier

## 🔧 Additional Features to Implement

For production use, consider adding:
- Backend API integration
- JWT token authentication
- Password reset functionality
- Email verification
- Social login options
- Form data persistence
- Loading states
- Toast notifications

## 🐛 Troubleshooting

### Common Issues

1. **Tailwind styles not loading**
   - Ensure `@tailwind` directives are in your CSS
   - Check `tailwind.config.js` content paths

2. **Validation not working**
   - Check console for JavaScript errors
   - Verify validation function logic

3. **Responsive design issues**
   - Test on different screen sizes
   - Verify Tailwind responsive classes

##  Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

##  Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the code comments

---
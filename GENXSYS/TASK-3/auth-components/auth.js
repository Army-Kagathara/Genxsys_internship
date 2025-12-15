// auth.js - Production Ready Component Library

class AuthComponents {
    constructor() {
        this.callbacks = {};
        this.eventHandlers = new Map();
        console.log('AuthComponents v2.0 initialized');
    }

    // Public API Methods
    showLogin(containerId) {
        if (!this.validateContainer(containerId)) return;
        
        this.cleanupEvents(containerId);
        this.renderComponent(containerId, this.getLoginHTML());
        this.setupLoginEvents(containerId);
    }

    showRegister(containerId) {
        if (!this.validateContainer(containerId)) return;
        
        this.cleanupEvents(containerId);
        this.renderComponent(containerId, this.getRegisterHTML());
        this.setupRegisterEvents(containerId);
    }

    showPasswordReset(containerId) {
        if (!this.validateContainer(containerId)) return;
        
        this.cleanupEvents(containerId);
        this.renderComponent(containerId, this.getPasswordResetHTML());
        this.setupPasswordResetEvents(containerId);
    }

    clearForms(containerId) {
        if (!this.validateContainer(containerId)) return;
        
        const container = document.getElementById(containerId);
        const forms = container.querySelectorAll('form');
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                if (input.type !== 'submit' && input.type !== 'button') {
                    input.value = '';
                    input.classList.remove('error');
                    
                    // Clear error messages
                    const errorId = `${input.id}Error`;
                    const errorElement = container.querySelector(`#${errorId}`);
                    if (errorElement) {
                        errorElement.classList.remove('show');
                    }
                }
            });
        });
        
        // Clear success messages
        const successMessages = container.querySelectorAll('.success-message');
        successMessages.forEach(msg => msg.classList.remove('show'));
    }

    // HTML Templates with Accessibility
    getLoginHTML() {
        return `
            <div class="auth-container" role="form" aria-labelledby="login-title">
                <div class="auth-card">
                    <h2 class="auth-title" id="login-title">Welcome Back</h2>
                    <p class="auth-subtitle">Sign in to your account</p>
                    
                    <form id="loginForm" novalidate>
                        <div class="form-group">
                            <label for="loginEmail" class="form-label required">Email Address</label>
                            <input 
                                type="email" 
                                class="form-input" 
                                id="loginEmail" 
                                required 
                                placeholder="Enter your email"
                                aria-required="true"
                                aria-describedby="loginEmailError"
                                autocomplete="email"
                            >
                            <div class="error-message" id="loginEmailError" role="alert" aria-live="polite"></div>
                        </div>
                        
                        <div class="form-group">
                            <label for="loginPassword" class="form-label required">Password</label>
                            <input 
                                type="password" 
                                class="form-input" 
                                id="loginPassword" 
                                required 
                                placeholder="Enter your password"
                                aria-required="true"
                                aria-describedby="loginPasswordError"
                                autocomplete="current-password"
                            >
                            <div class="error-message" id="loginPasswordError" role="alert" aria-live="polite"></div>
                        </div>
                        
                        <button type="submit" class="btn btn-primary" id="loginBtn" aria-label="Sign in to your account">
                            Sign In
                        </button>
                    </form>
                    
                    <div class="auth-links">
                        <a class="auth-link" id="forgotLink" role="button" tabindex="0">
                            Forgot your password?
                        </a>
                        <div class="auth-divider">
                            <span>Don't have an account? </span>
                            <a class="auth-link" id="registerLink" role="button" tabindex="0">
                                Sign up
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getRegisterHTML() {
        return `
            <div class="auth-container" role="form" aria-labelledby="register-title">
                <div class="auth-card">
                    <h2 class="auth-title" id="register-title">Create Account</h2>
                    <p class="auth-subtitle">Join us today</p>
                    
                    <form id="registerForm" novalidate>
                        <div class="form-group">
                            <label for="registerName" class="form-label required">Full Name</label>
                            <input 
                                type="text" 
                                class="form-input" 
                                id="registerName" 
                                required 
                                placeholder="Enter your full name"
                                aria-required="true"
                                aria-describedby="registerNameError"
                                autocomplete="name"
                            >
                            <div class="error-message" id="registerNameError" role="alert" aria-live="polite"></div>
                        </div>
                        
                        <div class="form-group">
                            <label for="registerEmail" class="form-label required">Email Address</label>
                            <input 
                                type="email" 
                                class="form-input" 
                                id="registerEmail" 
                                required 
                                placeholder="Enter your email"
                                aria-required="true"
                                aria-describedby="registerEmailError"
                                autocomplete="email"
                            >
                            <div class="error-message" id="registerEmailError" role="alert" aria-live="polite"></div>
                        </div>
                        
                        <div class="form-group">
                            <label for="registerPassword" class="form-label required">Password</label>
                            <input 
                                type="password" 
                                class="form-input" 
                                id="registerPassword" 
                                required 
                                placeholder="Create a password"
                                aria-required="true"
                                aria-describedby="registerPasswordError registerPasswordStrength"
                                autocomplete="new-password"
                            >
                            <div class="password-strength">
                                <div class="strength-meter" id="passwordStrengthMeter"></div>
                            </div>
                            <div class="strength-text" id="passwordStrengthText"></div>
                            <div class="error-message" id="registerPasswordError" role="alert" aria-live="polite"></div>
                        </div>
                        
                        <div class="form-group">
                            <label for="registerConfirm" class="form-label required">Confirm Password</label>
                            <input 
                                type="password" 
                                class="form-input" 
                                id="registerConfirm" 
                                required 
                                placeholder="Confirm your password"
                                aria-required="true"
                                aria-describedby="registerConfirmError"
                                autocomplete="new-password"
                            >
                            <div class="error-message" id="registerConfirmError" role="alert" aria-live="polite"></div>
                        </div>
                        
                        <button type="submit" class="btn btn-primary" id="registerBtn" aria-label="Create new account">
                            Create Account
                        </button>
                    </form>
                    
                    <div class="auth-links">
                        <div class="auth-divider">
                            <span>Already have an account? </span>
                            <a class="auth-link" id="loginLink" role="button" tabindex="0">
                                Sign in
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getPasswordResetHTML() {
        return `
            <div class="auth-container" role="form" aria-labelledby="reset-title">
                <div class="auth-card">
                    <h2 class="auth-title" id="reset-title">Reset Password</h2>
                    <p class="auth-subtitle">Enter your email to reset your password</p>
                    
                    <div class="success-message" id="successMessage" role="alert" aria-live="polite">
                        Password reset link sent to your email!
                    </div>
                    
                    <form id="resetForm" novalidate>
                        <div class="form-group">
                            <label for="resetEmail" class="form-label required">Email Address</label>
                            <input 
                                type="email" 
                                class="form-input" 
                                id="resetEmail" 
                                required 
                                placeholder="Enter your email"
                                aria-required="true"
                                aria-describedby="resetEmailError"
                                autocomplete="email"
                            >
                            <div class="error-message" id="resetEmailError" role="alert" aria-live="polite"></div>
                        </div>
                        
                        <button type="submit" class="btn btn-primary" id="resetBtn" aria-label="Send password reset link">
                            Send Reset Link
                        </button>
                    </form>
                    
                    <div class="auth-links">
                        <a class="auth-link" id="backLink" role="button" tabindex="0">
                            Back to login
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    // Event Setup with Event Delegation
    setupLoginEvents(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const handler = (e) => {
            if (e.target.id === 'loginForm' || e.target.closest('#loginForm')) {
                e.preventDefault();
                this.handleLogin(e, containerId);
            }
            
            if (e.target.id === 'forgotLink' || e.target.closest('#forgotLink')) {
                e.preventDefault();
                if (this.callbacks.onForgotPassword) {
                    this.callbacks.onForgotPassword();
                } else {
                    this.callbacks.onShowReset?.() || this.showPasswordReset(containerId);
                }
            }
            
            if (e.target.id === 'registerLink' || e.target.closest('#registerLink')) {
                e.preventDefault();
                if (this.callbacks.onShowRegister) {
                    this.callbacks.onShowRegister();
                } else {
                    this.callbacks.onShowRegister?.() || this.showRegister(containerId);
                }
            }
        };

        container.addEventListener('submit', handler);
        container.addEventListener('click', handler);
        container.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.target.closest('#loginForm')) {
                e.preventDefault();
                this.handleLogin(e, containerId);
            }
        });

        // Real-time validation
        const emailInput = container.querySelector('#loginEmail');
        const passwordInput = container.querySelector('#loginPassword');
        
        if (emailInput) {
            emailInput.addEventListener('input', () => {
                this.validateEmail('loginEmail', 'loginEmailError', containerId);
            });
        }
        
        if (passwordInput) {
            passwordInput.addEventListener('input', () => {
                this.validatePassword('loginPassword', 'loginPasswordError', containerId);
            });
        }

        this.eventHandlers.set(containerId, handler);
    }

    setupRegisterEvents(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const handler = (e) => {
            if (e.target.id === 'registerForm' || e.target.closest('#registerForm')) {
                e.preventDefault();
                this.handleRegister(e, containerId);
            }
            
            if (e.target.id === 'loginLink' || e.target.closest('#loginLink')) {
                e.preventDefault();
                this.callbacks.onShowLogin?.() || this.showLogin(containerId);
            }
        };

        container.addEventListener('submit', handler);
        container.addEventListener('click', handler);

        // Real-time validation with password strength
        const nameInput = container.querySelector('#registerName');
        const emailInput = container.querySelector('#registerEmail');
        const passwordInput = container.querySelector('#registerPassword');
        const confirmInput = container.querySelector('#registerConfirm');
        
        if (nameInput) {
            nameInput.addEventListener('input', () => {
                this.validateName('registerName', 'registerNameError', containerId);
            });
        }
        
        if (emailInput) {
            emailInput.addEventListener('input', () => {
                this.validateEmail('registerEmail', 'registerEmailError', containerId);
            });
        }
        
        if (passwordInput) {
            passwordInput.addEventListener('input', () => {
                this.validatePassword('registerPassword', 'registerPasswordError', containerId);
                this.updatePasswordStrength(containerId);
            });
        }
        
        if (confirmInput) {
            confirmInput.addEventListener('input', () => {
                this.validateConfirmPassword(containerId);
            });
        }

        this.eventHandlers.set(containerId, handler);
    }

    setupPasswordResetEvents(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const handler = (e) => {
            if (e.target.id === 'resetForm' || e.target.closest('#resetForm')) {
                e.preventDefault();
                this.handlePasswordReset(e, containerId);
            }
            
            if (e.target.id === 'backLink' || e.target.closest('#backLink')) {
                e.preventDefault();
                this.callbacks.onShowLogin?.() || this.showLogin(containerId);
            }
        };

        container.addEventListener('submit', handler);
        container.addEventListener('click', handler);

        // Real-time validation
        const emailInput = container.querySelector('#resetEmail');
        if (emailInput) {
            emailInput.addEventListener('input', () => {
                this.validateEmail('resetEmail', 'resetEmailError', containerId);
            });
        }

        this.eventHandlers.set(containerId, handler);
    }

    // Validation Methods
    validateEmail(inputId, errorId, containerId) {
        const email = this.getValue(inputId, containerId);
        const error = this.getError(errorId, containerId);
        
        if (!email) {
            return this.showError(error, 'Email is required', containerId, inputId);
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return this.showError(error, 'Please enter a valid email address', containerId, inputId);
        }
        
        this.hideError(error, containerId, inputId);
        return true;
    }

    validatePassword(inputId, errorId, containerId) {
        const password = this.getValue(inputId, containerId);
        const error = this.getError(errorId, containerId);
        
        if (!password) {
            return this.showError(error, 'Password is required', containerId, inputId);
        }
        
        if (password.length < 8) {
            return this.showError(error, 'Password must be at least 8 characters', containerId, inputId);
        }
        
        this.hideError(error, containerId, inputId);
        return true;
    }

    validateName(inputId, errorId, containerId) {
        const name = this.getValue(inputId, containerId);
        const error = this.getError(errorId, containerId);
        
        if (!name) {
            return this.showError(error, 'Full name is required', containerId, inputId);
        }
        
        if (name.length < 2) {
            return this.showError(error, 'Name must be at least 2 characters', containerId, inputId);
        }
        
        this.hideError(error, containerId, inputId);
        return true;
    }

    validateConfirmPassword(containerId) {
        const password = this.getValue('registerPassword', containerId);
        const confirm = this.getValue('registerConfirm', containerId);
        const error = this.getError('registerConfirmError', containerId);
        
        if (!confirm) {
            return this.showError(error, 'Please confirm your password', containerId, 'registerConfirm');
        }
        
        if (password !== confirm) {
            return this.showError(error, 'Passwords do not match', containerId, 'registerConfirm');
        }
        
        this.hideError(error, containerId, 'registerConfirm');
        return true;
    }

    updatePasswordStrength(containerId) {
        const password = this.getValue('registerPassword', containerId);
        const meter = document.querySelector('#passwordStrengthMeter');
        const text = document.querySelector('#passwordStrengthText');
        
        if (!meter || !text || !password) return;
        
        let score = 0;
        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/\d/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        const strengthClasses = ['very-weak', 'weak', 'fair', 'good', 'strong'];
        const strengthText = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
        
        meter.className = 'strength-meter ' + strengthClasses[score];
        text.textContent = password ? `Password strength: ${strengthText[score]}` : '';
    }

    // Form Handlers
    async handleLogin(e, containerId) {
        if (!this.validateEmail('loginEmail', 'loginEmailError', containerId) || 
            !this.validatePassword('loginPassword', 'loginPasswordError', containerId)) {
            return;
        }

        const data = {
            email: this.getValue('loginEmail', containerId),
            password: this.getValue('loginPassword', containerId)
        };

        const btn = this.getButton('loginBtn', containerId);
        this.setLoading(btn, true, 'Signing In...');

        try {
            if (this.callbacks.onLogin) {
                await this.callbacks.onLogin(data);
            } else {
                // Demo fallback - NEVER expose password
                console.log('Login attempt:', { email: data.email });
                await this.delay(1500);
                console.log('Login successful (demo)');
            }
        } catch (error) {
            this.showError(
                this.getError('loginEmailError', containerId),
                error.message || 'Login failed. Please try again.',
                containerId,
                'loginEmail'
            );
        } finally {
            this.setLoading(btn, false, 'Sign In');
        }
    }

    async handleRegister(e, containerId) {
        const validations = [
            this.validateName('registerName', 'registerNameError', containerId),
            this.validateEmail('registerEmail', 'registerEmailError', containerId),
            this.validatePassword('registerPassword', 'registerPasswordError', containerId),
            this.validateConfirmPassword(containerId)
        ];
        
        if (!validations.every(v => v)) return;

        const data = {
            name: this.getValue('registerName', containerId),
            email: this.getValue('registerEmail', containerId),
            password: this.getValue('registerPassword', containerId)
        };

        const btn = this.getButton('registerBtn', containerId);
        this.setLoading(btn, true, 'Creating Account...');

        try {
            if (this.callbacks.onRegister) {
                await this.callbacks.onRegister(data);
            } else {
                // Demo fallback
                console.log('Registration attempt:', { 
                    name: data.name, 
                    email: data.email 
                });
                await this.delay(1500);
                console.log('Registration successful (demo)');
            }
        } catch (error) {
            this.showError(
                this.getError('registerEmailError', containerId),
                error.message || 'Registration failed. Please try again.',
                containerId,
                'registerEmail'
            );
        } finally {
            this.setLoading(btn, false, 'Create Account');
        }
    }

    async handlePasswordReset(e, containerId) {
        if (!this.validateEmail('resetEmail', 'resetEmailError', containerId)) return;

        const data = {
            email: this.getValue('resetEmail', containerId)
        };

        const btn = this.getButton('resetBtn', containerId);
        this.setLoading(btn, true, 'Sending...');

        try {
            if (this.callbacks.onPasswordReset) {
                await this.callbacks.onPasswordReset(data);
            } else {
                // Demo fallback
                console.log('Password reset requested for:', data.email);
                await this.delay(1500);
                this.showSuccess(containerId);
                console.log('Reset link sent (demo)');
            }
        } catch (error) {
            this.showError(
                this.getError('resetEmailError', containerId),
                error.message || 'Failed to send reset link.',
                containerId,
                'resetEmail'
            );
        } finally {
            this.setLoading(btn, false, 'Send Reset Link');
        }
    }

    // Utility Methods
    validateContainer(containerId) {
        if (!containerId) {
            console.error('Container ID is required');
            return false;
        }
        
        const container = document.getElementById(containerId);
        if (!container) {
            console.error(`Container with ID "${containerId}" not found`);
            return false;
        }
        
        return true;
    }

    cleanupEvents(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const handler = this.eventHandlers.get(containerId);
        if (handler) {
            container.removeEventListener('submit', handler);
            container.removeEventListener('click', handler);
            this.eventHandlers.delete(containerId);
        }
    }

    renderComponent(containerId, html) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = html;
        }
    }

    getValue(inputId, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return '';
        
        const element = container.querySelector(`#${inputId}`);
        return element ? element.value.trim() : '';
    }

    getError(errorId, containerId) {
        const container = document.getElementById(containerId);
        return container ? container.querySelector(`#${errorId}`) : null;
    }

    getButton(buttonId, containerId) {
        const container = document.getElementById(containerId);
        return container ? container.querySelector(`#${buttonId}`) : null;
    }

    showError(element, message, containerId, inputId) {
        if (!element) return false;
        
        element.textContent = message;
        element.classList.add('show');
        
        // Add error class to input
        if (inputId) {
            const container = document.getElementById(containerId);
            const input = container?.querySelector(`#${inputId}`);
            if (input) {
                input.classList.add('error');
                input.focus();
            }
        }
        
        return false;
    }

    hideError(element, containerId, inputId) {
        if (!element) return;
        
        element.classList.remove('show');
        
        // Remove error class from input
        if (inputId) {
            const container = document.getElementById(containerId);
            const input = container?.querySelector(`#${inputId}`);
            if (input) {
                input.classList.remove('error');
            }
        }
    }

    showSuccess(containerId) {
        const container = document.getElementById(containerId);
        const element = container?.querySelector('#successMessage');
        if (element) {
            element.classList.add('show');
            setTimeout(() => element.classList.remove('show'), 5000);
        }
    }

    setLoading(button, loading, text) {
        if (!button) return;
        
        if (loading) {
            button.disabled = true;
            button.innerHTML = `<div class="loading"></div> ${text}`;
            button.setAttribute('aria-busy', 'true');
        } else {
            button.disabled = false;
            button.textContent = text;
            button.setAttribute('aria-busy', 'false');
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Callback Setters
    set onLogin(callback) { this.callbacks.onLogin = callback; }
    set onRegister(callback) { this.callbacks.onRegister = callback; }
    set onPasswordReset(callback) { this.callbacks.onPasswordReset = callback; }
    set onShowLogin(callback) { this.callbacks.onShowLogin = callback; }
    set onShowRegister(callback) { this.callbacks.onShowRegister = callback; }
    set onForgotPassword(callback) { this.callbacks.onForgotPassword = callback; }
    set onShowReset(callback) { this.callbacks.onShowReset = callback; }

    // Cleanup method for Single Page Applications
    destroy(containerId) {
        this.cleanupEvents(containerId);
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = '';
        }
    }
}

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthComponents;
}

if (typeof window !== 'undefined') {
    window.AuthComponents = AuthComponents;
}
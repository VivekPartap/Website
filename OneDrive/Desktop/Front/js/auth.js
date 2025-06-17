// Auth Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Vanta.js background
    if (document.querySelector('.auth-container')) {
        initVantaBackground();
        setupAuthForms();
    }
});

function initVantaBackground() {
    VANTA.NET({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x00f0ff,
        backgroundColor: 0x0a0a1a,
        points: 12.00,
        maxDistance: 22.00,
        spacing: 17.00
    });
}

function setupAuthForms() {
    // DOM Elements
    const tabBtns = document.querySelectorAll('.auth-tabs .tab-btn');
    const authForms = document.querySelectorAll('.auth-form');
    const tabIndicator = document.querySelector('.tab-indicator');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    const formStatus = document.querySelector('.form-status');
    
    // Check URL for tab parameter
    const urlParams = new URLSearchParams(window.location.search);
    const activeTab = urlParams.get('tab');
    
    // Set active tab based on URL or default to login
    if (activeTab === 'register') {
        switchTab('register');
    } else {
        switchTab('login');
    }
    
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
    
    // Toggle password visibility
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('icon-eye');
                icon.classList.add('icon-eye-off');
            } else {
                input.type = 'password';
                icon.classList.remove('icon-eye-off');
                icon.classList.add('icon-eye');
            }
        });
    });
    
    // Login form submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = loginForm.elements['email'].value;
        const password = loginForm.elements['password'].value;
        const remember = loginForm.elements['remember'].checked;
        
        // Validate form
        if (!email || !password) {
            showFormStatus('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showFormStatus('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="icon-spinner"></i> Authenticating...';
        
        try {
            // Simulate API call (replace with actual fetch in production)
            await simulateLogin(email, password, remember);
            
            // Show success message
            showFormStatus('Login successful! Redirecting...', 'success');
            
            // In a real app, you would redirect after successful login
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 1500);
        } catch (error) {
            // Show error message
            showFormStatus('Invalid email or password', 'error');
            console.error('Login error:', error);
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="icon-login"></i> Login';
        }
    });
    
    // Register form submission
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = registerForm.elements['name'].value;
        const email = registerForm.elements['email'].value;
        const password = registerForm.elements['password'].value;
        const confirm = registerForm.elements['confirm'].value;
        const terms = registerForm.elements['terms'].checked;
        
        // Validate form
        if (!name || !email || !password || !confirm) {
            showFormStatus('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showFormStatus('Please enter a valid email address', 'error');
            return;
        }
        
        if (password !== confirm) {
            showFormStatus('Passwords do not match', 'error');
            return;
        }
        
        if (password.length < 8) {
            showFormStatus('Password must be at least 8 characters', 'error');
            return;
        }
        
        if (!terms) {
            showFormStatus('You must accept the terms and conditions', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = registerForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="icon-spinner"></i> Creating account...';
        
        try {
            // Simulate API call (replace with actual fetch in production)
            await simulateRegister(name, email, password);
            
            // Show success message
            showFormStatus('Registration successful! Redirecting...', 'success');
            
            // In a real app, you would redirect after successful registration
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 1500);
        } catch (error) {
            // Show error message
            showFormStatus('Registration failed. Please try again.', 'error');
            console.error('Registration error:', error);
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="icon-user-plus"></i> Create Account';
        }
    });
    
    // Social auth buttons
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'google' : 'github';
            initiateSocialAuth(provider);
        });
    });
    
    // Helper functions
    function switchTab(tabName) {
        // Update tab buttons
        tabBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-tab') === tabName) {
                btn.classList.add('active');
            }
        });
        
        // Update tab indicator position
        const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
        const btnWidth = activeBtn.offsetWidth;
        const btnPosition = activeBtn.offsetLeft;
        tabIndicator.style.width = `${btnWidth}px`;
        tabIndicator.style.transform = `translateX(${btnPosition}px)`;
        
        // Update forms visibility
        authForms.forEach(form => {
            form.classList.remove('active');
            if (form.getAttribute('data-tab') === tabName) {
                form.classList.add('active');
            }
        });
        
        // Clear form status
        formStatus.className = 'form-status';
    }
    
    function showFormStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        
        // Scroll to status message
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Hide message after 5 seconds for success, keep errors visible
        if (type === 'success') {
            setTimeout(() => {
                formStatus.style.opacity = '0';
                setTimeout(() => {
                    formStatus.className = 'form-status';
                    formStatus.style.opacity = '1';
                }, 500);
            }, 5000);
        }
    }
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    // Simulate API calls (replace with actual fetch in production)
    function simulateLogin(email, password, remember) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate random success/failure for demo
                const isSuccess = Math.random() > 0.2; // 80% success rate
                
                if (isSuccess) {
                    console.log('Login successful:', { email, remember });
                    resolve({ status: 'success' });
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 1500);
        });
    }
    
    function simulateRegister(name, email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate random success/failure for demo
                const isSuccess = Math.random() > 0.2; // 80% success rate
                
                if (isSuccess) {
                    console.log('Registration successful:', { name, email });
                    resolve({ status: 'success' });
                } else {
                    reject(new Error('Registration failed'));
                }
            }, 1500);
        });
    }
    
    function initiateSocialAuth(provider) {
        console.log(`Initiating ${provider} authentication`);
        // In a real app, this would redirect to the provider's auth endpoint
        // or open a popup for OAuth flow
        showFormStatus(`Redirecting to ${provider} authentication...`, 'success');
    }
}

// Add icon spinners animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .icon-spinner {
        animation: spin 1s linear infinite;
    }
`;
document.head.appendChild(style);
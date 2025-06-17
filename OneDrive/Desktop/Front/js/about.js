// About Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Vanta.js background
    if (document.querySelector('.about-section')) {
        initVantaBackground();
        setupFeedbackForm();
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

function setupFeedbackForm() {
    const feedbackForm = document.getElementById('feedback-form');
    const formStatus = document.createElement('div');
    formStatus.className = 'form-status';
    feedbackForm.insertBefore(formStatus, feedbackForm.firstChild);

    feedbackForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: feedbackForm.elements['name'].value,
            email: feedbackForm.elements['email'].value,
            subject: feedbackForm.elements['subject'].value,
            message: feedbackForm.elements['message'].value,
            subscribe: feedbackForm.elements['subscribe'].checked,
            timestamp: new Date().toISOString()
        };

        // Validate form
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            showFormStatus('Please fill in all required fields', 'error');
            return;
        }

        if (!isValidEmail(formData.email)) {
            showFormStatus('Please enter a valid email address', 'error');
            return;
        }

        // Show loading state
        const submitBtn = feedbackForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="icon-spinner"></i> Sending...';

        try {
            // In a real application, this would be an API call to your backend
            // Here we simulate the API call with a timeout
            await simulateApiCall(formData);
            
            // Show success message
            showFormStatus('Thank you for your feedback! We will get back to you soon.', 'success');
            feedbackForm.reset();
        } catch (error) {
            // Show error message
            showFormStatus('Failed to send your message. Please try again later.', 'error');
            console.error('Feedback submission error:', error);
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="icon-send"></i> Send Message';
        }
    });

    // Helper function to show form status messages
    function showFormStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        
        // Scroll to status message
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Hide message after 5 seconds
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

    // Email validation
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Simulate API call (replace with actual fetch in production)
    function simulateApiCall(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate random success/failure for demo
                const isSuccess = Math.random() > 0.2; // 80% success rate
                
                if (isSuccess) {
                    console.log('Feedback submitted:', data);
                    resolve({ status: 'success' });
                } else {
                    reject(new Error('Network error'));
                }
            }, 1500);
        });
    }

    // In a real application, you would have something like:
    /*
    async function submitFeedback(data) {
        try {
            const response = await fetch('/api/feedback', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            return await response.json();
        } catch (error) {
            throw error;
        }
    }
    */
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
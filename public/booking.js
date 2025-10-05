/**
 * booking.js
 * Handles form submission, client-side validation, AJAX request, and the success modal.
 */


document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.querySelector('.form-panel form');
    const submitButton = document.querySelector('.submit-button');
    const successModal = document.getElementById('successModal'); 

    if (!bookingForm || !submitButton || !successModal) {
        console.error('One or more required elements (form, button, or modal) not found in the DOM.');
        return;
    }

    // --- Modal Control Functions ---

    /**
     * Shows the success modal and handles cleanup/resetting the form.
     */
    const showSuccessModal = () => {
        // 1. Display the modal
        successModal.classList.remove('hidden');
        
        // 2. Clear the form
        bookingForm.reset(); 
    };

    /**
     * Hides the success modal and resets the submit button.
     * This function is attached to the "Got It" button in the modal HTML.
     */
    window.closeModal = () => {
        successModal.classList.add('hidden');
        // Reset button state on the main form
        submitButton.innerHTML = 'Confirm Booking';
        submitButton.style.backgroundColor = ''; // Reset to CSS default/var
        submitButton.disabled = false;
    };


    // --- 1. Client-Side Validation Utility Functions ---

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const isValidPhone = (phone) => {
        const phoneRegex = /^[\s\d\-\(\)]{7,}$/;
        return phoneRegex.test(phone.trim());
    };

    const isServiceSelected = (selectElement) => {
        return selectElement.value !== "";
    };

    const setError = (inputElement, message) => {
        const inputGroup = inputElement.closest('.input-group');
        if (!inputGroup) return;

        let errorDisplay = inputGroup.querySelector('.error-message');
        if (!errorDisplay) {
            errorDisplay = document.createElement('div');
            errorDisplay.classList.add('error-message');
            // Basic inline styling for error message visibility
            errorDisplay.style.color = '#dc3545'; 
            errorDisplay.style.fontSize = '0.85rem';
            errorDisplay.style.marginTop = '5px';
            inputGroup.appendChild(errorDisplay);
        }

        errorDisplay.textContent = message;
        inputElement.style.borderColor = '#dc3545'; 
    };

    const clearError = (inputElement) => {
        const inputGroup = inputElement.closest('.input-group');
        if (!inputGroup) return;

        const errorDisplay = inputGroup.querySelector('.error-message');
        if (errorDisplay) {
            errorDisplay.remove(); 
        }
        inputElement.style.borderColor = '';
    };

    // --- 2. Main Validation Logic ---

    const validateForm = (formData) => {
        let isValid = true;
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const brandInput = document.getElementById('brand');
        const serviceSelect = document.getElementById('service');
        const datetimeInput = document.getElementById('datetime');

        // Clear all previous errors
        [nameInput, emailInput, phoneInput, brandInput, serviceSelect, datetimeInput].forEach(clearError);

        if (formData.get('name').trim().length < 2) {
            setError(nameInput, 'Please enter your full name.');
            isValid = false;
        }

        if (!isValidEmail(formData.get('email'))) {
            setError(emailInput, 'Please enter a valid email address.');
            isValid = false;
        }

        if (!isValidPhone(formData.get('phone'))) {
            setError(phoneInput, 'Please enter a valid phone number.');
            isValid = false;
        }

        if (formData.get('brand').trim() === '') {
            setError(brandInput, 'Laptop brand/model is required.');
            isValid = false;
        }

        if (!isServiceSelected(serviceSelect)) {
            setError(serviceSelect, 'Please select a service type.');
            isValid = false;
        }

        if (formData.get('datetime').trim() === '') {
            setError(datetimeInput, 'Please select a preferred date and time.');
            isValid = false;
        } else {
             const selectedDateTime = new Date(formData.get('datetime'));
             // Check if date is in the future
             if (selectedDateTime <= new Date()) {
                 setError(datetimeInput, 'Appointment must be in the future.');
                 isValid = false;
             }
        }
        
        return isValid;
    };

    // --- 3. Form Submission Handler ---

    bookingForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(bookingForm);
        
        if (!validateForm(formData)) {
            return;
        }

        // Set loading state
        submitButton.disabled = true;
        const originalButtonText = submitButton.textContent;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Scheduling...';


        const bookingData = Object.fromEntries(formData.entries());
        const jsonBody = JSON.stringify(bookingData);

        try {
            // NOTE: This assumes your server endpoint is ready to handle this POST request.
            const response = await fetch(bookingForm.action, {
                method: bookingForm.method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: jsonBody
            });

            if (response.ok) {
                // SUCCESS: Show the modal!
                showSuccessModal(); 
                
            } else {
                // FAILURE: Server responded with error status
                const errorData = await response.json().catch(() => ({ message: `Error ${response.status}: Failed to process booking.` }));
                throw new Error(errorData.message || 'Server responded with an error.');
            }

        } catch (error) {
            console.error('Submission Error:', error);
            alert(`Booking Failed! Please try again. Details: ${error.message || 'Network issue'}`);

            // Reset button state on failure
            submitButton.textContent = originalButtonText;
            submitButton.style.backgroundColor = '';
            submitButton.disabled = false;
        }
    });

    // Event listeners to clear errors as the user interacts
    const inputFields = bookingForm.querySelectorAll('input, select, textarea');
    inputFields.forEach(input => {
        input.addEventListener('input', () => {
            clearError(input);
        });
    });
});
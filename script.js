        // Dark/Light Mode Toggle
        const themeBtn = document.getElementById('themeBtn');
        const themeToggle = document.getElementById('themeToggle');
        
        function toggleTheme() {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                themeBtn.innerHTML = '<i class="fas fa-sun"></i> Switch to Light Mode';
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                themeBtn.innerHTML = '<i class="fas fa-moon"></i> Switch to Dark Mode';
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        }
        
        themeBtn.addEventListener('click', toggleTheme);
        themeToggle.addEventListener('click', toggleTheme);

        // Counter Game
        const counterValue = document.getElementById('counterValue');
        const incrementBtn = document.getElementById('incrementBtn');
        const resetBtn = document.getElementById('resetBtn');
        const timerDisplay = document.getElementById('timer');
        
        let count = 0;
        let timeLeft = 10;
        let timerInterval;
        
        function updateCounter() {
            count++;
            counterValue.textContent = count;
        }
        
        function startGame() {
            if (timeLeft === 10) {
                timerInterval = setInterval(() => {
                    timeLeft--;
                    timerDisplay.textContent = `Time: ${timeLeft}s`;
                    
                    if (timeLeft <= 0) {
                        clearInterval(timerInterval);
                        incrementBtn.disabled = true;
                        timerDisplay.textContent = "Time's up!";
                    }
                }, 1000);
            }
        }
        
        function resetGame() {
            clearInterval(timerInterval);
            count = 0;
            counterValue.textContent = count;
            timeLeft = 10;
            timerDisplay.textContent = `Time: ${timeLeft}s`;
            incrementBtn.disabled = false;
        }
        
        incrementBtn.addEventListener('click', updateCounter);
        incrementBtn.addEventListener('click', startGame);
        resetBtn.addEventListener('click', resetGame);

        // FAQ Section
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                const icon = question.querySelector('i');
                
                answer.classList.toggle('open');
                
                if (answer.classList.contains('open')) {
                    icon.className = 'fas fa-chevron-up';
                } else {
                    icon.className = 'fas fa-chevron-down';
                }
            });
        });

        // Dropdown Menu
        const dropdownToggle = document.querySelector('.dropdown-toggle');
        const dropdownMenu = document.querySelector('.dropdown-menu');
        
        dropdownToggle.addEventListener('click', () => {
            dropdownMenu.classList.toggle('open');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.dropdown')) {
                dropdownMenu.classList.remove('open');
            }
        });

        // Tabbed Interface
        const tabs = document.querySelectorAll('.tab');
        const tabContents = document.querySelectorAll('.tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                
                // Remove active class from all tabs and contents
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                // Add active class to clicked tab and corresponding content
                tab.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });


        // Registration Form Validation
        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('registrationForm');
            const successMessage = document.getElementById('successMessage');
            
            // Get all form fields
            const fullName = document.getElementById('fullName');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirmPassword');
            const country = document.getElementById('country');
            const terms = document.getElementById('terms');
            
            // Password toggle functionality
            const passwordToggles = document.querySelectorAll('.password-toggle');
            passwordToggles.forEach(toggle => {
                toggle.addEventListener('click', function() {
                    const input = this.parentElement.querySelector('input');
                    if (input.type === 'password') {
                        input.type = 'text';
                        this.classList.remove('fa-eye');
                        this.classList.add('fa-eye-slash');
                    } else {
                        input.type = 'password';
                        this.classList.remove('fa-eye-slash');
                        this.classList.add('fa-eye');
                    }
                });
            });
            
            // Validation functions
            function validateFullName() {
                const value = fullName.value.trim();
                if (value.length < 2) {
                    showError(fullName, 'Please enter your full name (min 2 characters)');
                    return false;
                } else {
                    showSuccess(fullName);
                    return true;
                }
            }
            
            function validateEmail() {
                const value = email.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    showError(email, 'Please enter a valid email address');
                    return false;
                } else {
                    showSuccess(email);
                    return true;
                }
            }
            
            function validatePhone() {
                const value = phone.value.trim();
                const phoneRegex = /^\d{10}$/;
                if (!phoneRegex.test(value)) {
                    showError(phone, 'Please enter a valid 10-digit phone number');
                    return false;
                } else {
                    showSuccess(phone);
                    return true;
                }
            }
            
            function validatePassword() {
                const value = password.value;
                const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
                if (!passwordRegex.test(value)) {
                    showError(password, 'Password must be at least 8 characters with uppercase, lowercase, number, and special character');
                    return false;
                } else {
                    showSuccess(password);
                    return true;
                }
            }
            
            function validateConfirmPassword() {
                const value = confirmPassword.value;
                if (value !== password.value) {
                    showError(confirmPassword, 'Passwords do not match');
                    return false;
                } else {
                    showSuccess(confirmPassword);
                    return true;
                }
            }
            
            function validateCountry() {
                const value = country.value;
                if (value === '') {
                    showError(country, 'Please select your country');
                    return false;
                } else {
                    showSuccess(country);
                    return true;
                }
            }
            
            function validateTerms() {
                if (!terms.checked) {
                    terms.parentElement.style.color = '#f72585';
                    return false;
                } else {
                    terms.parentElement.style.color = '';
                    return true;
                }
            }
            
            // Show error function
            function showError(input, message) {
                const formGroup = input.parentElement.parentElement;
                const errorMessage = formGroup.querySelector('.error-message');
                
                formGroup.classList.add('show-error');
                formGroup.classList.remove('show-success');
                errorMessage.querySelector('span').textContent = message;
            }
            
            // Show success function
            function showSuccess(input) {
                const formGroup = input.parentElement.parentElement;
                
                formGroup.classList.remove('show-error');
                formGroup.classList.add('show-success');
            }
            
            // Real-time validation
            fullName.addEventListener('input', validateFullName);
            email.addEventListener('input', validateEmail);
            phone.addEventListener('input', validatePhone);
            password.addEventListener('input', validatePassword);
            confirmPassword.addEventListener('input', validateConfirmPassword);
            country.addEventListener('change', validateCountry);
            terms.addEventListener('change', function() {
                if (this.checked) {
                    this.parentElement.style.color = '';
                }
            });
            
            // Form submission
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Validate all fields
                const isFullNameValid = validateFullName();
                const isEmailValid = validateEmail();
                const isPhoneValid = validatePhone();
                const isPasswordValid = validatePassword();
                const isConfirmPasswordValid = validateConfirmPassword();
                const isCountryValid = validateCountry();
                const isTermsValid = validateTerms();
                
                if (isFullNameValid && isEmailValid && isPhoneValid && 
                    isPasswordValid && isConfirmPasswordValid && 
                    isCountryValid && isTermsValid) {
                    // Form is valid - show success message
                    form.style.display = 'none';
                    successMessage.style.display = 'block';
                    
                    // You would typically submit the form to a server here
                    // For demo purposes, we're just showing the success message
                }
            });
        });

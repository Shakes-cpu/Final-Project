document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form[data-validate="true"]');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            const requiredFields = form.querySelectorAll('[data-required]');
            let valid = true;
            requiredFields.forEach(field => {
                const value = field.value.trim();
                if (!value) {
                    valid = false;
                    field.setAttribute('aria-invalid', 'true');
                } else {
                    field.removeAttribute('aria-invalid');
                }
            });

            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
                if (!emailOk) {
                    valid = false;
                    emailInput.setAttribute('aria-invalid', 'true');
                }
            }

            const password = form.querySelector('input[name="password"]');
            const confirm = form.querySelector('input[name="confirmPassword"]');
            if (password && password.value.length < 6) {
                valid = false;
                password.setAttribute('aria-invalid', 'true');
            }
            if (password && confirm && password.value !== confirm.value) {
                valid = false;
                confirm.setAttribute('aria-invalid', 'true');
            }

            if (!valid) {
                e.preventDefault();
                alert('Please correct the highlighted fields.');
            }
        });
    });
});



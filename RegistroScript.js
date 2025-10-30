document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.form-step');
    const nextBtns = document.querySelectorAll('.btn-next');
    const prevBtns = document.querySelectorAll('.btn-prev');
    const form = document.getElementById('registroForm');
    const progressBar = document.querySelector('.progress');
    const logoInput = document.getElementById('logo');
    const logoLabel = document.querySelector('label[for="logo"]');

    let currentStep = 0;

    nextBtns.forEach(button => {
        button.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                goToStep(currentStep + 1);
            }
        });
    });

    prevBtns.forEach(button => {
        button.addEventListener('click', () => {
            goToStep(currentStep - 1);
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateStep(currentStep)) {
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            // Guardar datos en localStorage
            localStorage.setItem('formData', JSON.stringify(data));

            // Animación de éxito y redirección
            const submitBtn = form.querySelector('.btn-submit');
            submitBtn.innerHTML = '✓ Redirigiendo...';
            submitBtn.style.backgroundColor = 'var(--success-color)';
            submitBtn.style.color = 'white';
            
            setTimeout(() => {
                window.location.href = 'Dashboard.html';
            }, 1500);
        }
    });

    function goToStep(stepIndex) {
        if (stepIndex >= 0 && stepIndex < steps.length) {
            steps[currentStep].classList.remove('active');
            steps[stepIndex].classList.add('active');
            currentStep = stepIndex;
            updateProgressBar();
        }
    }

    function updateProgressBar() {
        const progressPercentage = ((currentStep) / (steps.length - 1)) * 100;
        progressBar.style.width = `${progressPercentage}%`;
    }

    function validateStep(stepIndex) {
        const currentStepFields = steps[stepIndex].querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        currentStepFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = 'red';
                // Podrías añadir un mensaje de error aquí
            } else {
                field.style.borderColor = 'var(--border-color)';
            }
        });

        return isValid;
    }

    logoInput.addEventListener('change', (e) => {
        const fileName = e.target.files[0] ? e.target.files[0].name : 'Seleccionar archivo';
        const fileUploadBtn = document.querySelector('.file-upload-btn');
        fileUploadBtn.textContent = fileName;
    });

    // Inicializar la barra de progreso
    updateProgressBar();
});

// Select elements
const ageForm = document.getElementById('age-form');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const submitBtn = document.getElementById('submit-btn');
const messageDisplay = document.getElementById('message');

// Function to check if inputs are valid and enable/disable button
function checkInputs() {
    const nameValue = nameInput.value.trim();
    const ageValue = ageInput.value.trim();

    if (nameValue !== '' && ageValue !== '') {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

// Add input event listeners to enable button
nameInput.addEventListener('input', checkInputs);
ageInput.addEventListener('input', checkInputs);

// Handle form submission
ageForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent page reload

    const name = nameInput.value.trim();
    const age = parseInt(ageInput.value.trim());

    // Clear previous message classes
    messageDisplay.className = '';
    messageDisplay.textContent = '';

    // Validation
    if (!name) {
        showMessage('Please enter your name.', 'error');
        return;
    }

    if (isNaN(age) || age <= 0) {
        showMessage('Please enter a valid age greater than 0.', 'error');
        return;
    }

    // Age Logic
    if (age >= 18 && age < 50) {
        showMessage(`Welcome ${name}, you are an adult.`, 'success');
    } else if (age < 18 && age > 12) {
        showMessage(`Sorry ${name}, you are still a teenager.`, 'error');
    } else if (age > 50) {
        showMessage(`Yehh ${name}, you are quite old.`, 'warning');
    } else {
        showMessage(`Hiii there ${name}, you are a young baby.`, 'error');
    }
});

// Helper function to display messages
function showMessage(text, type) {
    messageDisplay.textContent = text;
    messageDisplay.className = type; // 'success' or 'error' defined in CSS
}

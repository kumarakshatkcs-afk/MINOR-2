const passwordDisplay = document.getElementById('passwordDisplay');
const copyBtn = document.getElementById('copyBtn');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generateBtn');

const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

function generatePassword() {
    let length = parseInt(lengthSlider.value);
    let chars = '';
    let password = '';

    if (uppercaseEl.checked) chars += UPPERCASE_CHARS;
    if (lowercaseEl.checked) chars += LOWERCASE_CHARS;
    if (numbersEl.checked) chars += NUMBER_CHARS;
    if (symbolsEl.checked) chars += SYMBOL_CHARS;

    if (chars === '') {
        passwordDisplay.innerText = 'Select Options!';
        return;
    }

    // Ensure at least one character from each selected type is included
    let requiredChars = [];
    if (uppercaseEl.checked) requiredChars.push(UPPERCASE_CHARS[Math.floor(Math.random() * UPPERCASE_CHARS.length)]);
    if (lowercaseEl.checked) requiredChars.push(LOWERCASE_CHARS[Math.floor(Math.random() * LOWERCASE_CHARS.length)]);
    if (numbersEl.checked) requiredChars.push(NUMBER_CHARS[Math.floor(Math.random() * NUMBER_CHARS.length)]);
    if (symbolsEl.checked) requiredChars.push(SYMBOL_CHARS[Math.floor(Math.random() * SYMBOL_CHARS.length)]);

    // Fill the rest
    for (let i = requiredChars.length; i < length; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }

    // Combine and shuffle
    password += requiredChars.join('');
    password = password.split('').sort(() => 0.5 - Math.random()).join('');

    passwordDisplay.innerText = password;
}

function copyToClipboard() {
    const password = passwordDisplay.innerText;
    if (!password || password === 'Select Options!') return;

    navigator.clipboard.writeText(password).then(() => {
        const originalText = passwordDisplay.innerText;
        passwordDisplay.innerText = 'Copied!';
        setTimeout(() => {
            passwordDisplay.innerText = originalText;
        }, 1500);
    });
}

// Event Listeners
lengthSlider.addEventListener('input', (e) => {
    lengthValue.innerText = e.target.value;
});

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Generate on load
generatePassword();

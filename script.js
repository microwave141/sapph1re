// Элементы DOM
const passwordInput = document.getElementById('password');
const copyButton = document.getElementById('copy-btn');
const generateButton = document.getElementById('generate');
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('length-value');
const lowercaseCheckbox = document.getElementById('lowercase');
const uppercaseCheckbox = document.getElementById('uppercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');
const strengthBars = document.querySelectorAll('.strength-bars .bar');
const strengthText = document.getElementById('strength-text');

// Наборы символов
const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+~';

// Обновление значения длины пароля
lengthSlider.addEventListener('input', function() {
    lengthValue.textContent = this.value;
});

// Генерация пароля
function generatePassword() {
    let characters = '';
    let password = '';

    // Формируем строку с доступными символами на основе выбранных опций
    if (lowercaseCheckbox.checked) characters += lowercase;
    if (uppercaseCheckbox.checked) characters += uppercase;
    if (numbersCheckbox.checked) characters += numbers;
    if (symbolsCheckbox.checked) characters += symbols;

    // Если ничего не выбрано
    if (characters.length === 0) {
        alert('Выберите хотя бы один тип символов!');
        return '';
    }

    // Генерируем пароль
    const length = parseInt(lengthSlider.value);
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    return password;
}

// Оценка сложности пароля
function checkPasswordStrength(password) {
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*()_+~]/.test(password)) strength++;

    return Math.min(strength, 4); // Максимум 4 уровня
}

// Обновление индикатора сложности
function updateStrengthIndicator(password) {
    const strength = checkPasswordStrength(password);
    
    // Сбрасываем все полосы
    strengthBars.forEach(bar => {
        bar.style.backgroundColor = '#ddd';
    });
    
    // Устанавливаем цвет в зависимости от сложности
    const colors = ['#ff4757', '#ffa502', '#2ed573', '#1e90ff'];
    const texts = ['Слабый', 'Средний', 'Хороший', 'Отличный'];
    
    for (let i = 0; i < strength; i++) {
        strengthBars[i].style.backgroundColor = colors[strength - 1];
    }
    
    strengthText.textContent = texts[strength - 1] || '-';
    strengthText.style.color = colors[strength - 1] || '#000';
}

// Копирование в буфер обмена
copyButton.addEventListener('click', function() {
    if (passwordInput.value) {
        passwordInput.select();
        document.execCommand('copy');
        alert('Пароль скопирован в буфер обмена!');
    }
});

// Генерация пароля при нажатии кнопки
generateButton.addEventListener('click', function() {
    const password = generatePassword();
    if (password) {
        passwordInput.value = password;
        updateStrengthIndicator(password);
    }
});

// Генерация первого пароля при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    const initialPassword = generatePassword();
    passwordInput.value = initialPassword;
    updateStrengthIndicator(initialPassword);
});
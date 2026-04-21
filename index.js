let formCounter = 1;

const form = document.getElementById('coffee-form');
const addBtn = document.querySelector('.add-button');
const overlay = document.getElementById('modal-overlay');
const modalCloseBtn = document.getElementById('modal-close');
const submitOrderBtn = document.getElementById('submit-order');
const timeInput = document.getElementById('delivery-time');

function updateBeverages() {
    const fieldsets = document.querySelectorAll('.beverage');
    fieldsets.forEach((fieldset, index) => {
        fieldset.querySelector('.beverage-count').textContent = `Напиток №${index + 1}`;
        const removeBtn = fieldset.querySelector('.remove-button');
        removeBtn.style.display = fieldsets.length > 1 ? 'block' : 'none';
    });
}

addBtn.addEventListener('click', () => {
    formCounter++;
    const fieldsets = document.querySelectorAll('.beverage');
    const lastFieldset = fieldsets[fieldsets.length - 1];
    const newFieldset = lastFieldset.cloneNode(true);

    newFieldset.querySelector('.wishes-input').value = '';
    newFieldset.querySelector('.wishes-preview').innerHTML = '';

    const radios = newFieldset.querySelectorAll('input[type="radio"]');
    radios.forEach(radio => radio.name = `milk_${formCounter}`);

    const checkboxes = newFieldset.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => cb.name = `options_${formCounter}`);

    lastFieldset.after(newFieldset);

    updateBeverages();
});

form.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-button')) {
        const fieldsets = document.querySelectorAll('.beverage');
        if (fieldsets.length > 1) {
            e.target.closest('.beverage').remove();
            updateBeverages();
        }
    }
});

form.addEventListener('input', (e) => {
    if (e.target.classList.contains('wishes-input')) {
        const preview = e.target.closest('.field').querySelector('.wishes-preview');
        const text = e.target.value;
        const regex = /(срочно|быстрее|побыстрее|скорее|поскорее|очень нужно)/gi;
        preview.innerHTML = text.replace(regex, '<b>$&</b>');
    }
});

function getCountWord(count) {
    const n = Math.abs(count) % 100;
    const lastDigit = n % 10;

    if (n > 10 && n < 20) {
        return "напитков";
    } else if (lastDigit === 1) {
        return "напиток";
    } else if (lastDigit > 1 && lastDigit < 5) {
        return "напитка";
    } else {
        return "напитков";
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fieldsets = document.querySelectorAll('.beverage');
    const count = fieldsets.length;

    document.getElementById('modal-beverage-count').textContent = `Вы заказали ${count} ${getCountWord(count)}`;

    const tbody = document.getElementById('modal-table-body');
    tbody.innerHTML = '';

    fieldsets.forEach(fieldset => {
        const select = fieldset.querySelector('.drink-select');
        const drinkName = select.options[select.selectedIndex].value;

        const milkName = fieldset.querySelector('input[type="radio"]:checked').value;

        const optionInputs = fieldset.querySelectorAll('input[type="checkbox"]:checked');
        const optionsArr = Array.from(optionInputs).map(opt => opt.value);
        const options = optionsArr.join(', ');

        const wishes = fieldset.querySelector('.wishes-preview').innerHTML;

        const tr = document.createElement('tr');
        tr.innerHTML = `
                <td>${drinkName}</td>
                <td>${milkName}</td>
                <td>${options}</td>
                <td>${wishes}</td>
            `;
        tbody.appendChild(tr);
    });

    overlay.style.display = 'flex';
});

function closeModal() {
    overlay.style.display = 'none';
}

modalCloseBtn.addEventListener('click', closeModal);

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        closeModal();
    }
});

submitOrderBtn.addEventListener('click', () => {
    const timeValue = timeInput.value;
    if (!timeValue) {
        alert('Пожалуйста, выберите время заказа.');
        return;
    }

    const [selectedHours, selectedMinutes] = timeValue.split(':').map(Number);

    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();

    if (selectedHours < currentHours || (selectedHours === currentHours && selectedMinutes < currentMinutes)) {
        timeInput.style.borderColor = 'red';
        alert("Мы не умеем перемещаться во времени. Выберите время позже, чем текущее");
    } else {
        timeInput.style.borderColor = '';
        closeModal();
    }
});
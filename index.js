const beveragesContainer = document.querySelector('.beverages');
const addButton = document.querySelector('.add-button');
const readyButton = document.querySelector('.submit-button');
const modalOverlay = document.querySelector('.modal-overlay');
const modalCloseButton = document.querySelector('.modal-close');
const modalCount = document.querySelector('.modal-count');
const orderTableBody = document.querySelector('.order-table-body');
const orderTimeInput = document.querySelector('.order-time-input');
const confirmButton = document.querySelector('.confirm-button');
const beverageTemplate = beveragesContainer.querySelector('.beverage').cloneNode(true);

const urgentWordsPattern =
    /(^|[^A-Za-zА-Яа-яЁё0-9])(очень\s+нужно|побыстрее|быстрее|поскорее|скорее|срочно)(?=$|[^A-Za-zА-Яа-яЁё0-9])/gi;

const milkLabels = {
    usual: 'обычное',
    'no fat': 'обезжиренное',
    soy: 'соевое',
    coconut: 'кокосовое',
};

const optionLabels = {
    'whipped cream': 'взбитые сливки',
    marshmallow: 'зефирки',
    chocolate: 'шоколад',
    cinnamon: 'корица',
};

function escapeHtml(value) {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function formatWishText(value) {
    const escapedText = escapeHtml(value);

    return escapedText.replace(urgentWordsPattern, (match, prefix, phrase) => {
        return `${prefix}<b>${phrase}</b>`;
    });
}

function updateWishPreview(beverage) {
    const wishInput = beverage.querySelector('.wish-input');
    const wishPreview = beverage.querySelector('.wish-preview');

    wishPreview.innerHTML = formatWishText(wishInput.value);
}

function getMinutesFromTime(timeValue) {
    if (!timeValue) {
        return null;
    }

    const [hoursText, minutesText] = timeValue.split(':');
    const hours = Number(hoursText);
    const minutes = Number(minutesText);

    if (Number.isNaN(hours) || Number.isNaN(minutes)) {
        return null;
    }

    return hours * 60 + minutes;
}

function isSelectedTimeEarlierThanCurrent() {
    const selectedMinutes = getMinutesFromTime(orderTimeInput.value);

    if (selectedMinutes === null) {
        return false;
    }

    const currentDate = new Date();
    const currentMinutes = currentDate.getHours() * 60 + currentDate.getMinutes();

    return selectedMinutes < currentMinutes;
}

function getDrinkWord(count) {
    const lastTwoDigits = count % 100;
    const lastDigit = count % 10;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return 'напитков';
    }

    if (lastDigit === 1) {
        return 'напиток';
    }

    if (lastDigit >= 2 && lastDigit <= 4) {
        return 'напитка';
    }

    return 'напитков';
}

function syncBeverages() {
    const beverages = beveragesContainer.querySelectorAll('.beverage');
    const canRemove = beverages.length > 1;

    beverages.forEach((beverage, index) => {
        const number = index + 1;
        const title = beverage.querySelector('.beverage-count');
        const milkInputs = beverage.querySelectorAll('input[type="radio"]');
        const removeButton = beverage.querySelector('.remove-beverage');

        title.textContent = `Напиток №${number}`;

        milkInputs.forEach((input) => {
            input.name = `milk-${number}`;
        });

        if (!beverage.querySelector('input[type="radio"]:checked') && milkInputs[0]) {
            milkInputs[0].checked = true;
        }

        removeButton.disabled = !canRemove;
        updateWishPreview(beverage);
    });
}

function addBeverage() {
    beveragesContainer.append(beverageTemplate.cloneNode(true));
    syncBeverages();
}

function removeBeverage(event) {
    const removeButton = event.target.closest('.remove-beverage');

    if (!removeButton || removeButton.disabled) {
        return;
    }

    const beverage = removeButton.closest('.beverage');
    beverage.remove();
    syncBeverages();
}

function handleBeveragesInput(event) {
    const wishInput = event.target.closest('.wish-input');

    if (!wishInput) {
        return;
    }

    const beverage = wishInput.closest('.beverage');

    if (!beverage) {
        return;
    }

    updateWishPreview(beverage);
}

function renderOrderInfo() {
    const beverages = beveragesContainer.querySelectorAll('.beverage');
    const count = beverages.length;

    modalCount.textContent = `Вы заказали ${count} ${getDrinkWord(count)}`;
    orderTableBody.innerHTML = '';

    beverages.forEach((beverage) => {
        const selectedDrink = beverage.querySelector('select option:checked').textContent;
        const selectedMilkInput = beverage.querySelector('input[type="radio"]:checked');
        const selectedMilkValue = selectedMilkInput ? selectedMilkInput.value : '';
        const selectedMilk = milkLabels[selectedMilkValue] || '-';

        const selectedOptions = Array.from(
            beverage.querySelectorAll('input[type="checkbox"]:checked')
        ).map((checkbox) => optionLabels[checkbox.value] || checkbox.value);

        const optionsText = selectedOptions.length ? selectedOptions.join(', ') : '-';
        const wishInput = beverage.querySelector('.wish-input');
        const wishText = wishInput ? wishInput.value.trim() : '';
        const wishValue = wishText || '-';

        const row = document.createElement('tr');
        [selectedDrink, selectedMilk, optionsText, wishValue].forEach((value) => {
            const cell = document.createElement('td');
            cell.textContent = value;
            row.append(cell);
        });

        orderTableBody.append(row);
    });
}

function openModal() {
    renderOrderInfo();
    orderTimeInput.classList.remove('error');
    modalOverlay.classList.add('is-open');
}

function closeModal() {
    orderTimeInput.classList.remove('error');
    modalOverlay.classList.remove('is-open');
}

function confirmOrder() {
    if (isSelectedTimeEarlierThanCurrent()) {
        orderTimeInput.classList.add('error');
        alert('Мы не умеем перемещаться во времени. Выберите время позже, чем текущее');
        return;
    }

    closeModal();
}

addButton.addEventListener('click', addBeverage);
beveragesContainer.addEventListener('click', removeBeverage);
beveragesContainer.addEventListener('input', handleBeveragesInput);
readyButton.addEventListener('click', openModal);

modalCloseButton.addEventListener('click', closeModal);
confirmButton.addEventListener('click', confirmOrder);
orderTimeInput.addEventListener('input', () => {
    orderTimeInput.classList.remove('error');
});

syncBeverages();

const beveragesContainer = document.querySelector('.beverages');
const addButton = document.querySelector('.add-button');
const readyButton = document.querySelector('.submit-button');
const modalOverlay = document.querySelector('.modal-overlay');
const modalCloseButton = document.querySelector('.modal-close');
const modalCount = document.querySelector('.modal-count');
const orderTableBody = document.querySelector('.order-table-body');
const beverageTemplate = beveragesContainer.querySelector('.beverage').cloneNode(true);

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

        const row = document.createElement('tr');
        row.innerHTML = `<td>${selectedDrink}</td><td>${selectedMilk}</td><td>${optionsText}</td>`;
        orderTableBody.append(row);
    });
}

function openModal() {
    renderOrderInfo();
    modalOverlay.classList.add('is-open');
}

function closeModal() {
    modalOverlay.classList.remove('is-open');
}

addButton.addEventListener('click', addBeverage);
beveragesContainer.addEventListener('click', removeBeverage);
readyButton.addEventListener('click', openModal);

modalCloseButton.addEventListener('click', closeModal);

syncBeverages();

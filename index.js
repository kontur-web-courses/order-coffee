const form = document.querySelector('.order-form');
const beveragesContainer = document.querySelector('.beverages');
const addButton = document.querySelector('.add-button');
const beverageTemplate = document.querySelector('#beverage-template');
const modal = document.querySelector('.modal');
const modalCloseButton = document.querySelector('.modal-close');
const modalSummary = document.querySelector('.modal-summary');
const orderTableBody = document.querySelector('.order-table-body');

function getBeverages() {
  return Array.from(beveragesContainer.querySelectorAll('.beverage'));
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

function updateBeverageState() {
  const beverages = getBeverages();
  const shouldDisableRemove = beverages.length === 1;

  beverages.forEach((beverage, index) => {
    const beverageNumber = index + 1;
    const title = beverage.querySelector('.beverage-count');
    const removeButton = beverage.querySelector('.remove-button');
    const milkInputs = beverage.querySelectorAll('input[type="radio"]');

    title.textContent = `Напиток №${beverageNumber}`;
    removeButton.disabled = shouldDisableRemove;

    milkInputs.forEach((input) => {
      input.name = `milk-${beverageNumber}`;
    });
  });
}

function createBeverage() {
  return beverageTemplate.content.firstElementChild.cloneNode(true);
}

function addBeverage() {
  beveragesContainer.append(createBeverage());
  updateBeverageState();
}

function closeModal() {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function openModal() {
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function getBeverageData(beverage) {
  const beverageName = beverage.querySelector('.beverage-select').value;
  const selectedMilk = beverage.querySelector('input[type="radio"]:checked');
  const selectedOptions = Array.from(
    beverage.querySelectorAll('input[type="checkbox"]:checked')
  );

  return {
    beverageName,
    milk: selectedMilk ? selectedMilk.value : '—',
    extras: selectedOptions.length
      ? selectedOptions.map((option) => option.value).join(', ')
      : '—',
  };
}

function fillOrderTable(orderItems) {
  orderTableBody.replaceChildren();

  orderItems.forEach((item) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${item.beverageName}</td>
      <td>${item.milk}</td>
      <td>${item.extras}</td>
    `;

    orderTableBody.append(row);
  });
}

addButton.addEventListener('click', addBeverage);

beveragesContainer.addEventListener('click', (event) => {
  const removeButton = event.target.closest('.remove-button');

  if (!removeButton || getBeverages().length === 1) {
    return;
  }

  removeButton.closest('.beverage').remove();
  updateBeverageState();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const orderItems = getBeverages().map(getBeverageData);
  const beverageCount = orderItems.length;

  modalSummary.textContent = `Вы заказали ${beverageCount} ${getDrinkWord(beverageCount)}`;
  fillOrderTable(orderItems);
  openModal();
});

modalCloseButton.addEventListener('click', closeModal);

addBeverage();

let drinkCount = 1;

document.querySelector('.add-button').addEventListener('click', () => {
  drinkCount++;
  
  const forms = document.querySelectorAll('.beverage');
  const firstForm = forms[0];
  const newForm = firstForm.cloneNode(true);
  
  newForm.querySelector('.beverage-count').textContent = `Напиток №${drinkCount}`;
  
  const milkRadios = newForm.querySelectorAll('input[type="radio"]');
  milkRadios.forEach((radio, index) => {
    radio.name = `milk${drinkCount}`;
    radio.checked = index === 0;
  });

  const checkboxes = newForm.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    checkbox.checked = false;
  });

  const textarea = newForm.querySelector('.wishes-input');
  if (textarea) textarea.value = '';
  
  const wishesOutput = newForm.querySelector('.wishes-output');
  if (wishesOutput) wishesOutput.innerHTML = '';

  const select = newForm.querySelector('select');
  select.value = 'espresso';

  firstForm.parentNode.insertBefore(newForm, document.querySelector('.add-button').parentNode);
  
  updateRemoveButtons();
});

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('remove-button')) {
    const forms = document.querySelectorAll('.beverage');
    if (forms.length > 1) {
      e.target.closest('.beverage').remove();
      updateRemoveButtons();
    }
  }
});

const modalOverlay = document.querySelector('.modal-overlay');
const modalCloseButton = document.querySelector('.modal-close');
const form = document.querySelector('form');

function getMilkText(value) {
  switch (value) {
    case 'usual':
      return 'обычное';
    case 'no-fat':
      return 'обезжиренное';
    case 'soy':
      return 'соевое';
    case 'coconut':
      return 'кокосовое';
    default:
      return '';
  }
}

function getAdditionalText(fieldset) {
  const dictionary = {
    'взбитых сливок': 'взбитые сливки',
    'зефирок': 'зефирки',
    'шоколад': 'шоколад',
    'корицу': 'корица'
  };
  
  const checkedOptions = Array.from(fieldset.querySelectorAll('input[type="checkbox"]:checked'));
  return checkedOptions
    .map(checkbox => {
      const label = checkbox.closest('label');
      const text = label ? label.innerText.trim() : checkbox.value;
      return dictionary[text] || text;
    })
    .join(', ');
}

function buildOrderTable() {
  const tbody = document.querySelector('.modal-order-table tbody');
  tbody.innerHTML = '';

  const forms = document.querySelectorAll('.beverage');
  forms.forEach(fieldset => {
    const drinkName = fieldset.querySelector('select').selectedOptions[0].textContent;
    const milkValue = fieldset.querySelector('input[type="radio"]:checked')?.value || '';
    const additionalText = getAdditionalText(fieldset);
    const wishesHTML = fieldset.querySelector('.wishes-output').innerHTML;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${drinkName}</td>
      <td>${getMilkText(milkValue)}</td>
      <td>${additionalText}</td>
      <td>${wishesHTML}</td>
    `;
    tbody.appendChild(row);
  });
}

function getDrinkWord(n) {
  let n100 = Math.abs(n) % 100;
  let n10 = n100 % 10;
  if (n100 >= 11 && n100 <= 19) return 'напитков';
  if (n10 >= 2 && n10 <= 4) return 'напитка';
  if (n10 === 1) return 'напиток';
  return 'напитков';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  
  const formsCount = document.querySelectorAll('.beverage').length;
  const drinkWord = getDrinkWord(formsCount);
  document.querySelector('.modal-drink-count').textContent = `Вы заказали ${formsCount} ${drinkWord}`;
  
  buildOrderTable();
  modalOverlay.classList.remove('hidden');
});

modalCloseButton.addEventListener('click', () => {
  modalOverlay.classList.add('hidden');
});

modalOverlay.addEventListener('click', (event) => {
  if (event.target === modalOverlay) {
    modalOverlay.classList.add('hidden');
  }
});

function updateRemoveButtons() {
  const forms = document.querySelectorAll('.beverage');
  forms.forEach(form => {
    const btn = form.querySelector('.remove-button');
    if (btn) {
      if (forms.length === 1) {
        btn.disabled = true;
        btn.style.cursor = 'not-allowed';
        btn.style.opacity = '0.5';
      } else {
        btn.disabled = false;
        btn.style.cursor = 'pointer';
        btn.style.opacity = '1';
      }
    }
  });
}

updateRemoveButtons();

document.addEventListener('input', (e) => {
  if (e.target.classList.contains('wishes-input')) {
    const text = String(e.target.value);
    
    const formatted = text.replace(/(срочно|быстрее|побыстрее|скорее|поскорее|очень нужно)/gi, '<b>$1</b>');
    
    const container = e.target.closest('.beverage');
    if (container) {
      const outputContainer = container.querySelector('.wishes-output');
      if (outputContainer) {
        outputContainer.innerHTML = formatted;
      }
    }
  }
});

const checkoutButton = document.querySelector('.checkout-button');
if (checkoutButton) {
  checkoutButton.addEventListener('click', () => {
    const timeInput = document.querySelector('.order-time');
    
    if (!timeInput.value) {
      timeInput.style.borderColor = 'red';
      return;
    }
    
    const [selectedHours, selectedMinutes] = timeInput.value.split(':').map(Number);
    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    
    const isPastTime = selectedHours < currentHours || 
                       (selectedHours === currentHours && selectedMinutes < currentMinutes);
                       
    if (isPastTime) {
      timeInput.style.borderColor = 'red';
      alert("Мы не умеем перемещаться во времени. Выберите время позже, чем текущее");
    } else {
      timeInput.style.borderColor = '';
      modalOverlay.classList.add('hidden');
    }
  });
}


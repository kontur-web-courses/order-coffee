document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('form');
  const addButton = document.querySelector('.add-button');
  const initialBeverage = document.querySelector('.beverage');
  const submitButton = document.querySelector('.submit-button');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.querySelector('.modal-close');

  initialBeverage
    .querySelector('.delete-button')
    .addEventListener('click', deleteBeverage);
  updateDeleteButtons();

  addButton.addEventListener('click', function () {
    const lastBeverage = document.querySelector('.beverage:last-of-type');
    const newBeverage = lastBeverage.cloneNode(true);
    const beverageCount = document.querySelectorAll('.beverage').length + 1;

    newBeverage.querySelector(
      '.beverage-count'
    ).textContent = `Напиток №${beverageCount}`;

    const newRadioName = `milk-${beverageCount}`;
    newBeverage.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.name = newRadioName;
    });

    resetBeverageForm(newBeverage);
    newBeverage
      .querySelector('.delete-button')
      .addEventListener('click', deleteBeverage);

    newBeverage
      .querySelector('textarea')
      .addEventListener('input', handleNotesInput);

    addButton.parentElement.before(newBeverage);
    updateDeleteButtons();
  });

  submitButton.addEventListener('click', function (e) {
    e.preventDefault();
    const drinkCount = document.querySelectorAll('.beverage').length;
    const drinkWord = getDrinkWord(drinkCount);

    document.getElementById(
      'drinks-count'
    ).textContent = `Вы заказали ${drinkCount} ${drinkWord}`;

    const tableBody = document.querySelector('#order-table tbody');
    tableBody.innerHTML = '';

    document.querySelector('#order-table thead tr').innerHTML = `
        <th>Напиток</th>
        <th>Молоко</th>
        <th>Дополнительно</th>
        <th>Примечание</th>
      `;

    document.querySelectorAll('.beverage').forEach((beverage) => {
      const row = document.createElement('tr');

      const drinkCell = document.createElement('td');
      drinkCell.textContent =
        beverage.querySelector('select').options[
          beverage.querySelector('select').selectedIndex
        ].text;
      row.appendChild(drinkCell);

      const milkCell = document.createElement('td');
      const selectedMilk = beverage.querySelector(
        'input[name^="milk"]:checked'
      );
      milkCell.textContent = getMilkText(selectedMilk.value);
      row.appendChild(milkCell);

      const optionsCell = document.createElement('td');
      const selectedOptions = Array.from(
        beverage.querySelectorAll('input[name="options"]:checked')
      )
        .map((checkbox) => getOptionText(checkbox.value))
        .join(', ');
      optionsCell.textContent = selectedOptions;
      row.appendChild(optionsCell);

      const notesCell = document.createElement('td');
      notesCell.innerHTML = highlightUrgentWords(
        beverage.querySelector('textarea').value
      );
      row.appendChild(notesCell);

      tableBody.appendChild(row);
    });

    modalOverlay.style.display = 'flex';
  });

  modalClose.addEventListener('click', function () {
    modalOverlay.style.display = 'none';
  });

  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) {
      modalOverlay.style.display = 'none';
    }
  });

  document.addEventListener('input', handleNotesInput);

  function deleteBeverage(e) {
    const beverages = document.querySelectorAll('.beverage');
    if (beverages.length <= 1) return;

    e.target.closest('.beverage').remove();

    document.querySelectorAll('.beverage').forEach((beverage, index) => {
      beverage.querySelector('.beverage-count').textContent = `Напиток №${
        index + 1
      }`;
      const newRadioName = `milk-${index + 1}`;
      beverage.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.name = newRadioName;
      });
    });

    updateDeleteButtons();
  }

  function resetBeverageForm(beverageForm) {
    beverageForm.querySelector('select').selectedIndex = 1;
    beverageForm.querySelector(
      'input[type="radio"][value="usual"]'
    ).checked = true;
    beverageForm
      .querySelectorAll('input[type="checkbox"]')
      .forEach((checkbox) => {
        checkbox.checked = false;
      });
    beverageForm.querySelector('textarea').value = '';
    beverageForm.querySelector('.notes-preview').textContent = '';
  }

  function updateDeleteButtons() {
    const beverages = document.querySelectorAll('.beverage');
    const deleteButtons = document.querySelectorAll('.delete-button');

    deleteButtons.forEach((button) => {
      button.style.display = beverages.length <= 1 ? 'none' : 'block';
    });
  }

  function getDrinkWord(count) {
    const lastTwo = count % 100;
    const lastOne = count % 10;

    if (lastTwo >= 11 && lastTwo <= 19) return 'напитков';
    if (lastOne === 1) return 'напиток';
    if (lastOne >= 2 && lastOne <= 4) return 'напитка';
    return 'напитков';
  }

  function getMilkText(value) {
    const milkTexts = {
      usual: 'обычное',
      'no-fat': 'обезжиренное',
      soy: 'соевое',
      coconut: 'кокосовое',
    };
    return milkTexts[value] || '';
  }

  function getOptionText(value) {
    const optionTexts = {
      'whipped cream': 'взбитые сливки',
      marshmallow: 'зефирки',
      chocolate: 'шоколад',
      cinnamon: 'корица',
    };
    return optionTexts[value] || value;
  }

  function handleNotesInput(e) {
    const target = e.target;
    if (target.classList.contains('notes')) {
      const preview = target.closest('.field').querySelector('.notes-preview');
      preview.innerHTML = highlightUrgentWords(target.value);
    }
  }

  function highlightUrgentWords(text) {
    const urgentWords = [
      'срочно',
      'быстрее',
      'побыстрее',
      'скорее',
      'поскорее',
      'очень нужно',
    ];

    return text
      .split(/\b/)
      .map((word) => {
        const lowerWord = word.toLowerCase();
        return urgentWords.some((urgent) => lowerWord.includes(urgent))
          ? `<b>${word}</b>`
          : word;
      })
      .join('');
  }
});

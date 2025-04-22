document.addEventListener('DOMContentLoaded', function () {
  // 1 и 2 пункт
  const form = document.querySelector('form');
  const addButton = document.querySelector('.add-button');
  const initialBeverage = document.querySelector('.beverage');

  initialBeverage
    .querySelector('.delete-button')
    .addEventListener('click', deleteBeverage);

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
    addButton.parentElement.before(newBeverage);
    updateDeleteButtons();
  });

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
  }

  function updateDeleteButtons() {
    const beverages = document.querySelectorAll('.beverage');
    const deleteButtons = document.querySelectorAll('.delete-button');

    deleteButtons.forEach((button) => {
      button.style.display = beverages.length <= 1 ? 'none' : 'block';
    });
  }

  updateDeleteButtons();

  //3 пункт
  const submitButton = document.querySelector('.submit-button');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.querySelector('.modal-close');

  submitButton.addEventListener('click', function (e) {
    e.preventDefault();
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

  // 4 и 5 пункт
  function getDrinkWord(count) {
    const lastTwo = count % 100;
    const lastOne = count % 10;

    if (lastTwo >= 11 && lastTwo <= 19) {
      return 'напитков';
    }

    if (lastOne === 1) {
      return 'напиток';
    }

    if (lastOne >= 2 && lastOne <= 4) {
      return 'напитка';
    }

    return 'напитков';
  }

  submitButton.addEventListener('click', function (e) {
    e.preventDefault();
    const drinkCount = document.querySelectorAll('.beverage').length;
    const drinkWord = getDrinkWord(drinkCount);

    document.getElementById(
      'modal-content'
    ).textContent = `Вы заказали ${drinkCount} ${drinkWord}`;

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
});

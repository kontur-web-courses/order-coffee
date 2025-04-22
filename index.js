document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const addButton = document.querySelector('.add-button');
    const submitButton = document.querySelector('.submit-button');

    function updateBeverageHeaders() {
        const beverages = document.querySelectorAll('.beverage');
        beverages.forEach((beverage, index) => {
            beverage.querySelector('.beverage-count').textContent = `Напиток №${index + 1}`;
        });
    }

    function createRemoveButton() {
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = '×';
        removeBtn.className = 'remove-button';
        removeBtn.style.cssText = `
      position: absolute;
      top: 5px;
      right: 10px;
      font-size: 18px;
      background: transparent;
      border: none;
      cursor: pointer;
    `;
        return removeBtn;
    }

    function addRemoveFunctionality(beverage) {
        beverage.style.position = 'relative';
        const removeBtn = createRemoveButton();
        beverage.appendChild(removeBtn);
        removeBtn.addEventListener('click', () => {
            const beverages = document.querySelectorAll('.beverage');
            if (beverages.length > 1) {
                beverage.remove();
                updateBeverageHeaders();
            }
        });
    }

    addRemoveFunctionality(document.querySelector('.beverage'));

    addButton.addEventListener('click', () => {
        const beverages = document.querySelectorAll('.beverage');
        const lastBeverage = beverages[beverages.length - 1];
        const newBeverage = lastBeverage.cloneNode(true);

        // Удаляем старую кнопку удаления и добавляем новую
        const oldRemove = newBeverage.querySelector('.remove-button');
        if (oldRemove) oldRemove.remove();
        addRemoveFunctionality(newBeverage);

        // Сбрасываем значения полей формы
        newBeverage.querySelectorAll('input[type="radio"]').forEach((radio, i) => {
            radio.checked = i === 0; // первый radio выбран
        });
        newBeverage.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
        newBeverage.querySelector('select').selectedIndex = 1; // Капучино

        form.insertBefore(newBeverage, addButton.closest('div'));
        updateBeverageHeaders();
    });

    submitButton.addEventListener('click', (e) => {
        e.preventDefault();
        showModal('Заказ принят!');
    });

    function showModal(message) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
      position: fixed;
      top: 0; left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    `;

        const modal = document.createElement('div');
        modal.style.cssText = `
      background: white;
      padding: 20px;
      border-radius: 10px;
      width: 500px;
      max-width: 90%;
      position: relative;
    `;
        modal.innerHTML = `<p style="font-size: 18px">${message}</p>`;

        const closeBtn = document.createElement('button');
        closeBtn.textContent = '×';
        closeBtn.style.cssText = `
      position: absolute;
      top: 10px;
      right: 10px;
      font-size: 20px;
      background: transparent;
      border: none;
      cursor: pointer;
    `;

        closeBtn.addEventListener('click', () => overlay.remove());

        modal.appendChild(closeBtn);
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
    }
});

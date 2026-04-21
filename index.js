let beverageCount = 1;

function updateNumbers() {
    const beverages = document.querySelectorAll('.beverage');
    beverages.forEach((bev, index) => {
        bev.querySelector('.beverage-count').textContent = `Напиток №${index + 1}`;
    });
    beverageCount = beverages.length;
}

function addRemoveButton(fieldset) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'remove-beverage';
    btn.textContent = '×';
    btn.onclick = () => {
        if (document.querySelectorAll('.beverage').length > 1) {
            fieldset.remove();
            updateNumbers();
        }
    };
    fieldset.prepend(btn);
}

const firstBeverage = document.querySelector('.beverage');
addRemoveButton(firstBeverage);
setupWishes(firstBeverage);

document.querySelector('.add-button').addEventListener('click', () => {
    const forms = document.querySelectorAll('.beverage');
    const lastForm = forms[forms.length - 1];
    const newForm = lastForm.cloneNode(true);

    beverageCount++;

    newForm.querySelector('.beverage-count').textContent = `Напиток №${beverageCount}`;

    newForm.querySelector('.extra-wishes').value = '';
    newForm.querySelector('.wishes-display').innerHTML = '';
    newForm.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);

    const radioButtons = newForm.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.name = `milk-${beverageCount}`;
    });

    newForm.querySelector('.remove-beverage').onclick = () => {
        if (document.querySelectorAll('.beverage').length > 1) {
            newForm.remove();
            updateNumbers();
        }
    };
    setupWishes(newForm);

    lastForm.after(newForm);
});

const modal = document.getElementById('modal-overlay');
const submitBtn = document.querySelector('.submit-button');
const closeModalBtn = document.querySelector('.close-modal');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const forms = document.querySelectorAll('.beverage');
    const drinks = document.getElementById('countDrinks');

    let ending = 'ков';
    if (11 <= forms.length % 100 && forms.length % 100 <= 14) {
        ending = 'ков';
    } else if (forms.length % 10 === 1) {
        ending = 'ок'
    } else if (2 <= forms.length % 10 && forms.length % 10 <= 4) {
        ending = 'ка';
    }
    drinks.textContent = `Вы заказали ${forms.length} напит${ending}`;

    const tableContainer = document.getElementById('tableContainer');
    let tableHTML = `
        <table class="order-table">
            <thead>
                <tr>
                    <th>Напиток</th>
                    <th>Молоко</th>
                    <th>Дополнительно</th>
                    <th>Пожелания</th>
                </tr>
            </thead>
            <tbody>
    `;

    forms.forEach(form => {
        const drinkSelect = form.querySelector('select');
        const drinkName = drinkSelect.options[drinkSelect.selectedIndex].text;

        const milkRadio = form.querySelector('input[type="radio"]:checked');
        const milkName = milkRadio.parentElement.querySelector('span').textContent.replace('молоке', '').trim();

        const checkboxes = form.querySelectorAll('input[type="checkbox"]:checked');
        const extras = Array.from(checkboxes)
            .map(cb => cb.parentElement.querySelector('span').textContent)
            .join(', ');

        const wishes = form.querySelector('.extra-wishes').value;

        tableHTML += `
            <tr>
                <td>${drinkName}</td>
                <td>${milkName}</td>
                <td>${extras}</td>
                <td>${wishes}</td>
            </tr>
        `;
    });

    tableHTML += `</tbody></table>`;
    tableContainer.innerHTML = tableHTML;
    modal.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

function highlightKeywords(text) {
    const keywords = ["срочно", "быстрее", "побыстрее", "скорее", "поскорее", "очень нужно"];
    const pattern = new RegExp(`(${keywords.join('|')})`, 'gi');
    return text.replace(pattern, '<b>$1</b>');
}

function setupWishes(fieldset) {
    const textarea = fieldset.querySelector('.extra-wishes');
    const display = fieldset.querySelector('.wishes-display');

    textarea.addEventListener('input', () => {
        const processedText = highlightKeywords(textarea.value);
        display.innerHTML = processedText;
    });
}
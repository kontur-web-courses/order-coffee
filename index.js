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

addRemoveButton(document.querySelector('.beverage'));

document.querySelector('.add-button').addEventListener('click', () => {
    const forms = document.querySelectorAll('.beverage');
    const lastForm = forms[forms.length - 1];
    const newForm = lastForm.cloneNode(true);

    beverageCount++;

    newForm.querySelector('.beverage-count').textContent = `Напиток №${beverageCount}`;

    const radioButtons = newForm.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.name = `milk-${beverageCount}`;
    });

    newForm.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);

    newForm.querySelector('.remove-beverage').onclick = () => {
        if (document.querySelectorAll('.beverage').length > 1) {
            newForm.remove();
            updateNumbers();
        }
    };

    lastForm.after(newForm);
});

const modal = document.getElementById('modal-overlay');
const submitBtn = document.querySelector('.submit-button');
const closeModalBtn = document.querySelector('.close-modal');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы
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
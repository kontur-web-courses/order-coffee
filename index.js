document.addEventListener('click', function (event) {
    if (event.target.classList.contains('add-button')) {
        const currentForm = document.querySelector('.beverage');
        const newForm = currentForm.cloneNode(true);
        newForm.querySelectorAll('input[type="checkbox"]').forEach(input => {
            input.checked = false;
        });
        newForm.querySelectorAll('input[type="radio"]').forEach(input => {
            input.checked = input.value === 'usual';
        });
        newForm.querySelector('select').value = 'capuccino';
        const count = document.querySelectorAll('.beverage').length + 1;
        newForm.querySelector('.beverage-count').textContent = `Напиток №${count}`;
        document.querySelector('form').insertBefore(
            newForm,
            document.querySelector('.add-button').parentElement
        );
    }
});

document.addEventListener('click', function (event) {

    if (event.target.classList.contains('clear-icon')) {
        const beverage = event.target.closest('.beverage');

        const all = document.querySelectorAll('.beverage');
        if (all.length === 1) {
            return;
        }

        beverage.remove();
    }
});


const modal = document.getElementById('modal');
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');

// Открытие
openModal.addEventListener('click', () => {
    modal.classList.add('active');
});

// Закрытие
closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    console.log('closeModal');
});

// Закрытие при клике на фон
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.remove('active');
    }
});

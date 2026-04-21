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
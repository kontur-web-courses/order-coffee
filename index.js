document.addEventListener('click', function (event) {
    if (event.target.classList.contains('add-button')) {
        const currentForm = document.querySelector('.beverage');
        const newForm = currentForm.cloneNode(true);
        const count = document.querySelectorAll('.beverage').length + 1;
        newForm.querySelectorAll('input[type="checkbox"]').forEach(input => {
            input.checked = false;
        });
        newForm.querySelectorAll('input[type="radio"]').forEach(input => {
            input.name = `milk${count}`;
            input.checked = input.value === 'usual';
        });
        newForm.querySelector('select').value = 'capuccino';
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

function get(counter) {
    let word = 'напитков';
    const strCounter = counter.toString();
    if ((strCounter.slice(-1) === '2' || strCounter.slice(-1) === '3' || strCounter.slice(-1) === '4')
        && !(counter % 100 >= 12 && counter % 100 <= 14)) {
        word = 'напитка';
    } else if(strCounter.slice(-1) === '1') {
        word = 'напиток';
    }
    return word;
}

openModal.addEventListener('click', () => {
    modal.classList.add('active');
    const counter = document.querySelectorAll('.beverage').length ;
    const word = get(counter);
    document.getElementById('modalText').textContent = `Вы заказали ${counter} ${word}`;
});


closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    console.log('closeModal');
});


window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.remove('active');
    }
});

openModal.addEventListener('click', (event) => {
    event.preventDefault();
    const beverages = document.querySelectorAll('.beverage');
    const tableContainer = document.getElementById('orderTable');
    let tableHTML = `
        <table border="1" style="width:100%; border-collapse: collapse; margin-top: 15px;">
            <tr>
                <th>Напиток</th>
                <th>Молоко</th>
                <th>Дополнительно</th>
            </tr>
    `;
    beverages.forEach(beverage => {
        const drink = beverage.querySelector('select option:checked').textContent;
        const milkInput = beverage.querySelector('input[type="radio"]:checked');
        const milk = milkInput ? milkInput.nextElementSibling.textContent : '-';
        const options = Array.from(
            beverage.querySelectorAll('input[type="checkbox"]:checked')
        ).map(input => input.nextElementSibling.textContent);
        tableHTML += `
            <tr>
                <td>${drink}</td>
                <td>${milk}</td>
                <td>${options.join(', ') || '-'}</td>
            </tr>
        `;
    });
    tableHTML += `</table>`;
    tableContainer.innerHTML = tableHTML;
    modal.classList.add('active');
});


const form = document.querySelector("form")

function getBeverageWordForm(count) {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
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

document.querySelector("form").onclick = (event) => {
    if (event.target.className === "add-button") {
        const f = document.querySelector("form");
        const beverages = document.querySelectorAll(".beverage");
        let maxId = -1;
        for (let i = 0; i < beverages.length; i++) {
            const id = Number(beverages[i].getAttribute("data-id"));
            if (id > maxId) {
                maxId = id;
            }
        }
        const originalBeverage = document.querySelector(".beverage");
        const newBeverage = originalBeverage.cloneNode(true);
        newBeverage.setAttribute("data-id", `${maxId + 1}`)
        newBeverage.querySelector(".beverage-count").textContent = `Напиток №${maxId + 1}`;
        const textArea = document.createElement("textarea");
        const labelArea = document.createElement("label");
        labelArea.textContent = "И еще что-то";
        labelArea.style.display = "block";
        const duplicatedText = document.createElement("p");
        duplicatedText.style.display = "none";
        newBeverage.appendChild(labelArea);
        newBeverage.appendChild(textArea);
        newBeverage.appendChild(duplicatedText);
        const addButton = document.querySelector(".add-button");
        f.insertBefore(newBeverage, addButton.parentElement);



        const radios = newBeverage.querySelectorAll('input[type="radio"]');
        radios.forEach(radio => {
            const newName = `milk_${newId}`;
            radio.setAttribute('name', newName);
            if (radio.value === 'usual') radio.checked = true;
            else radio.checked = false;
        });

        const checkboxes = newBeverage.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });

        const select = newBeverage.querySelector('select');
        if (select) {
            select.value = 'capuccino';
        }


        updateBeveragesNumbering();
    }
}
function updateBeveragesNumbering() {
    const beverages = document.querySelectorAll('.beverage');
    beverages.forEach((beverage, index) => {
        const id = beverage.getAttribute('data-id');
        beverage.querySelector('.beverage-count').textContent = `Напиток №${index + 1}`;
    });
}

form.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-button')) {
        const beverages = document.querySelectorAll('.beverage');
        if (beverages.length > 1) {
            event.target.closest('.beverage').remove();
        }
    }
});

document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const beverages = [];

    document.querySelectorAll('.beverage').forEach((fieldset, index) => {
        const drink = fieldset.querySelector('select').value;
        const milk = fieldset.querySelector('input[name="milk"]:checked')?.value;
        const options = Array.from(fieldset.querySelectorAll('input[name="options"]:checked'))
            .map(cb => cb.value);
        beverages.push({ id: index + 1, drink, milk, options });
    });

    console.log('Заказ:', beverages);
    document.getElementById('order-modal').classList.remove('hidden');
    document.getElementById('beverages-quantity').textContent = beverages.length;
});

function createOrderTable(beverages) {
    let tableHtml = `
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <thead>
                <tr>
                    <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Напиток</th>
                    <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Молоко</th>
                    <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Дополнительно</th>
                </tr>
            </thead>
            <tbody>`;


    beverages.forEach(beverage => {
        const optionsText = beverage.options.length > 0 ? beverage.options.join(', ') : '';
        tableHtml += `
            <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">${beverage.drink}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${beverage.milk}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${optionsText}</td>
            </tr>
        `;
    });

    tableHtml += `
            </tbody>
        </table>
    `;

    return tableHtml;
}

function getFormData() {
    const beverages = [];

    document.querySelectorAll('.beverage').forEach((fieldset, index) => {
        const select = fieldset.querySelector('select');
        const drinkName = select.options[select.selectedIndex].text;

        const milkRadio = fieldset.querySelector('input[type="radio"]:checked');
        const milkName = milkRadio ? milkRadio.nextElementSibling.textContent : '';

        const options = [];
        const checkedOptions = fieldset.querySelectorAll('input[type="checkbox"]:checked');
        checkedOptions.forEach(checkbox => {
            options.push(checkbox.nextElementSibling.textContent);
        });

        beverages.push({
            drink: drinkName,
            milk: milkName,
            options: options
        });
    });

    return beverages;
}

function updateModalWithTable() {
    const beverages = getFormData();
    const count = beverages.length;
    const word = getBeverageWordForm(count);

    document.getElementById('beverages-quantity').textContent = count;
    document.getElementById('beverages-word').textContent = word;

    const modalContent = document.querySelector('.modal-content');
    const oldTable = modalContent.querySelector('.order-table');
    if (oldTable) {
        oldTable.remove();
    }

    const tableDiv = document.createElement('div');
    tableDiv.className = 'order-table';
    tableDiv.innerHTML = createOrderTable(beverages);
    modalContent.appendChild(tableDiv);
}
form.addEventListener('submit', (event) => {
    event.preventDefault();
    updateModalWithTable();
    modalOverlay.classList.remove('hidden');
});

const modalOverlay = document.getElementById('order-modal');
const closeModalButton = document.querySelector('.close-modal-button');

closeModalButton.addEventListener('click', () => {
    modalOverlay.classList.add('hidden');
});










document.querySelector("form").addEventListener("input", (event) => {
    if (event.target.tagName === "TEXTAREA") {
        const p = event.target.parentElement.querySelector("p");
        if (p){
            p.style.display = "block";
            p.textContent = event.target.value;
        }
    }
})

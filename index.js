const modal = document.getElementById('modal');
const openBtn = document.getElementById('submit');
const closeBtn = document.getElementById('closeModalBtn');
const orderMessage = document.getElementById('orderMessage');
let realCount = 1;
let numDrink = 1;
openBtn.addEventListener('click', (e) => {
    e.preventDefault();
    updateModalMessage();
    modal.classList.add('active');
});

closeBtn.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }

});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
    }
});

document.getElementById('closeModalBtn').addEventListener('click', () => {})

const container = document.querySelector('.form');

container.addEventListener('click', (e) => {
    if (e.target.classList.contains('label-close')) {
        const fieldset = e.target.closest('.beverage');
        if (fieldset && realCount !== 1) {
            fieldset.remove();
            realCount--;
        }
    }
});

document.getElementsByClassName('add-button')[0].addEventListener('click', (e) => {
    e.target.insertAdjacentHTML( "beforebegin", `<fieldset class="beverage">
        <div class="beverage-close-container">
          <h4 class="beverage-count">Напиток №${++numDrink}</h4>
          <span class="label-close" id="beverage-cross">&times;</span>
        </div>
        <label class="field">
          <span class="label-text">Я буду</span>
          <select>
            <option value="espresso">Эспрессо</option>
            <option value="capuccino" selected>Капучино</option>
            <option value="cacao">Какао</option>
          </select>
        </label>
        <div class="field">
          <span class="checkbox-label">Сделайте напиток на</span>
          <label class="checkbox-field">
            <input type="radio" name="milk${numDrink}" value="usual" checked />
            <span>обычном молоке</span>
          </label>
          <label class="checkbox-field">
            <input type="radio" name="milk${numDrink}" value="no-fat" />
            <span>обезжиренном молоке</span>
          </label>
          <label class="checkbox-field">
            <input type="radio" name="milk${numDrink}" value="soy" />
            <span>соевом молоке</span>
          </label>
          <label class="checkbox-field">
            <input type="radio" name="milk${numDrink}" value="coconut" />
            <span>кокосовом молоке</span>
          </label>
        </div>
        <div class="field">
          <span class="checkbox-label">Добавьте к напитку:</span>
          <label class="checkbox-field">
            <input type="checkbox" name="options" value="whipped cream" />
            <span>взбитых сливок</span>
          </label>
          <label class="checkbox-field">
            <input type="checkbox" name="options" value="marshmallow" />
            <span>зефирок</span>
          </label>
          <label class="checkbox-field">
            <input type="checkbox" name="options" value="chocolate" />
            <span>шоколад</span>
          </label>
          <label class="checkbox-field">
            <input type="checkbox" name="options" value="cinnamon" />
            <span>корицу</span>
          </label>
        </div>
      </fieldset>`)
    realCount++;
})

function getDrinkWordForm(count) {
    const lastTwoDigits = count % 100;
    const lastDigit = count % 10;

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

function updateModalMessage() {
    orderMessage.innerHTML = generateReceipt();
}

function generateReceipt() {
    const beverages = document.querySelectorAll('.beverage');
    const rows = [];
    
    for (let beverage of beverages) {
        const drinkSelect = beverage.querySelector('select');
        const drinkName = drinkSelect.options[drinkSelect.selectedIndex].text;
        
        const milkRadio = beverage.querySelector('input[type="radio"]:checked');
        const milkType = milkRadio ? milkRadio.nextElementSibling.textContent : '—';
        
        const checkboxes = beverage.querySelectorAll('input[type="checkbox"]:checked');
        const toppings = Array.from(checkboxes).map(cb => {
        switch(cb.value) {
            case 'whipped cream': return 'взбитые сливки';
            case 'marshmallow': return 'зефирки';
            case 'chocolate': return 'шоколад';
            case 'cinnamon': return 'корица';
            default: return cb.value;
        }
        }).join(', ') || '—';
        
        rows.push({ drinkName, milkType, toppings });
    }
    
    let tableHtml = '<table style="width:100%; border-collapse: collapse; margin-top: 15px;">';
    tableHtml += '<thead><tr><th>Напиток</th><th>Молоко</th><th>Дополнительно</th></tr></thead><tbody>';
    
    for (let row of rows) {
        tableHtml += `<tr>
        <td style="border:1px solid #ddd; padding:8px;">${row.drinkName}</td>
        <td style="border:1px solid #ddd; padding:8px;">${row.milkType}</td>
        <td style="border:1px solid #ddd; padding:8px;">${row.toppings}</td>
        </tr>`;
    }
    
    tableHtml += '</tbody></table>';
    
    const totalDrinks = rows.length;
    const word = getDrinkWordForm(totalDrinks);
    const summary = `<p>Вы заказали ${totalDrinks} ${word}:</p>`;
    
    return summary + tableHtml;
}
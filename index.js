const modal = document.getElementById('modal');
const openBtn = document.getElementById('submit');
const closeBtn = document.getElementById('closeModalBtn');
const orderMessage = document.getElementById('orderMessage');

let numDrink = 1;

openBtn.addEventListener('click', (e) => {
    e.preventDefault();
    updateModalMessage();
    modal.classList.add('active');
});

closeBtn.addEventListener('click', () => {
modal.classList.remove('active');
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

document.getElementsByClassName('add-button')[0].addEventListener('click', (e) => {
    e.target.insertAdjacentHTML( "beforebegin", `<fieldset class="beverage">
        <div class="beverage-close-container">
          <h4 class="beverage-count">Напиток №${++numDrink}</h4>
          <span class="close" id="beverage-cross">&times;</span>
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
            <input type="radio" name="milk" value="usual" checked />
            <span>обычном молоке</span>
          </label>
          <label class="checkbox-field">
            <input type="radio" name="milk" value="no-fat" />
            <span>обезжиренном молоке</span>
          </label>
          <label class="checkbox-field">
            <input type="radio" name="milk" value="soy" />
            <span>соевом молоке</span>
          </label>
          <label class="checkbox-field">
            <input type="radio" name="milk" value="coconut" />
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
  const beverageBlocks = document.querySelectorAll('.beverage');
  const count = beverageBlocks.length;
  const wordForm = getDrinkWordForm(count);
  orderMessage.textContent = `Вы заказали ${count} ${wordForm}`;
}
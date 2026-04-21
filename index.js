const modal = document.getElementById('modal');
const openBtn = document.getElementById('submit');
const closeBtn = document.getElementById('closeModalBtn');
let numDrink = 1;
let realCount = 1;
openBtn.addEventListener('click', (e) => {
    e.preventDefault();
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

const container = document.querySelector('.form');

container.addEventListener('click', (e) => {
    if (e.target.classList.contains('label-close')) {
        const fieldset = e.target.closest('.label');
        if (fieldset && realCount !== 1) {
            fieldset.remove();
            realCount--;
        }
    }
});

document.getElementsByClassName('add-button')[0].addEventListener('click', (e) => {
    e.target.insertAdjacentHTML( "beforebegin", `<fieldset class="label">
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
    realCount++;
})


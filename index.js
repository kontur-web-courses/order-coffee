let count = 1;

function addCoffee() {
    count++;
    const field = document.createElement("fieldset");
    field.setAttribute("id", "coffee-" + count.toString());
    field.classList.add("beverage");
    field.innerHTML = `<h4 class=\"beverage-count\">Напиток ${count}</h4>\n` +
        "        <label class=\"field\">\n" +
        "          <span class=\"label-text\">Я буду</span>\n" +
        "          <select>\n" +
        "            <option value=\"espresso\">Эспрессо</option>\n" +
        "            <option value=\"capuccino\" selected>Капучино</option>\n" +
        "            <option value=\"cacao\">Какао</option>\n" +
        "          </select>\n" +
        "        </label>\n" +
        `        <div class="field" id="order_${count}">\n` +
        "          <span class=\"checkbox-label\">Сделайте напиток на</span>\n" +
        "          <label class=\"checkbox-field\">\n" +
        `            <input type="radio" name="milk${count}" value="usual" checked />\n` +
        "            <span>обычном молоке</span>\n" +
        "          </label>\n" +
        "          <label class=\"checkbox-field\">\n" +
        `            <input type="radio" name="milk${count}" value="no-fat" />\n` +
        "            <span>обезжиренном молоке</span>\n" +
        "          </label>\n" +
        "          <label class=\"checkbox-field\">\n" +
        `            <input type="radio" name="milk${count}" value="soy" />\n` +
        "            <span>соевом молоке</span>\n" +
        "          </label>\n" +
        "          <label class=\"checkbox-field\">\n" +
        `            <input type="radio" name="milk${count}" value="coconut" />\n` +
        "            <span>кокосовом молоке</span>\n" +
        "          </label>\n" +
        "        </div>\n" +
        "        <div class=\"field\">\n" +
        "          <span class=\"checkbox-label\">Добавьте к напитку:</span>\n" +
        "          <label class=\"checkbox-field\">\n" +
        `            <input type="checkbox" name="options${count}" value="whipped cream" />\n` +
        "            <span>взбитых сливок</span>\n" +
        "          </label>\n" +
        "          <label class=\"checkbox-field\">\n" +
        `            <input type="checkbox" name="options${count}" value="marshmallow" />\n` +
        "            <span>зефирок</span>\n" +
        "          </label>\n" +
        "          <label class=\"checkbox-field\">\n" +
        `            <input type="checkbox" name="options${count}" value="chocolate" />\n` +
        "            <span>шоколад</span>\n" +
        "          </label>\n" +
        "          <label class=\"checkbox-field\">\n" +
        `            <input type="checkbox" name="options${count}" value="cinnamon" />\n` +
        "            <span>корицу</span>\n" +
        "          </label>\n" +
        `<div>
            <button type="button" onclick="deleteCoffee(this.id)" id="delete-${count}">Х</button>
        </div>` +
        "        </div>";
    document.querySelector(`#coffee-${count - 1}`).after(field);
}

function deleteCoffee(id) {
    if (count === 1)
        return;
    const element = document.getElementById("coffee-" + id.split('-')[1].toString());
    element.remove();
    count--;
}

function readyForm(e){
    document.querySelector('.overlay').classList.add('active');
    e.preventDefault();
}

function closeModal(){
    document.querySelector('.overlay').classList.remove('active');
}

function addCoffeeCount(){
    const element = document.createElement('p')
    element.textContent = `Вы заказали ${count} напитков`
    document.querySelector('.overlay').append(element)
}

document.querySelector('.submit-button').addEventListener('click', (e) => {
    document.querySelector('.overlay').classList.add('active');
    document.querySelector('.overlay-content').textContent = `Заказ принят!Вы заказали ${count} ${getWord(count)}`
    e.preventDefault()
});

function getWord(n) {
    const forms = ['напиток', 'напитка', 'напитков'];
    let c = n % 100;
    let c1 = c % 10;
    if (c > 10 && c < 20)
        return forms[0];
    if (c1 > 1 && c1 < 5)
        return forms[1];
    return forms[0];
}
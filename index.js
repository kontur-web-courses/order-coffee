document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const addButton = document.querySelector('.add-button');
    const highlightWords = [
        /\bсрочно\b/gi,
        /\bбыстрее\b/gi,
        /\bпобыстрее\b/gi,
        /\bскорее\b/gi,
        /\bпоскорее\b/gi,
        /\bочень нужно\b/gi
    ];
    form.addEventListener('submit', e => {
        e.preventDefault();
        showModal();
    });
    function enhanceFieldset(fs) {
        const wrapper = document.createElement('div');
        wrapper.classList.add('wish-wrapper');
        const label = document.createElement('label');
        label.textContent = 'И еще вот что';
        label.classList.add('wish-label');
        const textarea = document.createElement('textarea');
        textarea.classList.add('wish-input');
        textarea.rows = 2;
        const live = document.createElement('div');
        live.classList.add('wish-live');
        live.setAttribute('aria-live', 'polite');
        textarea.addEventListener('input', () => {
            let text = textarea.value; // Получаем исходный текст
            highlightWords.forEach(rx => {
                text = text.replace(rx, match => `<b>${match}</b>`);
            });
            live.innerHTML = text;
        });
        wrapper.appendChild(label);
        wrapper.appendChild(textarea);
        wrapper.appendChild(live);
        fs.appendChild(wrapper);
    }

    function reindex() {
        form.querySelectorAll('fieldset.beverage').forEach((item, idx) => {
            item.querySelector('.beverage-count').textContent = `Напиток №${idx + 1}`;
            item.querySelectorAll('input[type="radio"]').forEach(radio => radio.name = `milk-${idx + 1}`);
            item.querySelectorAll('input[type="checkbox"]').forEach(chk => chk.name = `options-${idx + 1}`);
            const x = item.querySelector('.wish-input');
            if (x) {
                x.id = `wish-${idx + 1}`;
                item.querySelector('.wish-live').id = `wish-live-${idx + 1}`;
            }
        });
    }

    function addRemoveButton(item) {
        item.classList.add('beverage-item');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.classList.add('remove-beverage');
        btn.innerHTML = '&times;';
        btn.addEventListener('click', () => {
            if (form.querySelectorAll('fieldset.beverage').length > 1) {
                item.remove();
                reindex();
            }
        });
        item.appendChild(btn);
    }
    addRemoveButton(form.querySelector('fieldset.beverage'));
    enhanceFieldset(form.querySelector('fieldset.beverage'));
    reindex();
    addButton.addEventListener('click', () => {
        const clone = form.querySelector('fieldset.beverage').cloneNode(true);
        clone.querySelectorAll('input[type="radio"]').forEach((r, i) => r.checked = i === 0);
        clone.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = false);
        clone.querySelector('button.remove-beverage')?.remove();
        clone.querySelector('.wish-wrapper')?.remove();
        addRemoveButton(clone);
        enhanceFieldset(clone);
        form.insertBefore(clone, addButton.parentElement);
        reindex();
    });
    
    function buildTable(beverages) {
        const table = document.createElement('table');
        table.classList.add('order-table');
        const thead = document.createElement('thead');
        const header = document.createElement('tr');
        ['Напиток','Молоко','Дополнительно','Пожелания'].forEach(text => {
            const th = document.createElement('th');
            th.textContent = text;
            th.classList.add('order-header');
            header.appendChild(th);
        });
        thead.appendChild(header);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');
        beverages.forEach((fs, idx) => {
            const row = document.createElement('tr');
            const drink = fs.querySelector('select').selectedOptions[0].textContent;
            const td1 = document.createElement('td');
            td1.textContent = drink;
            td1.classList.add('order-cell');
            row.appendChild(td1);
            const milk = fs.querySelector('input[type="radio"]:checked')?.closest('label').querySelector('span').textContent || '';
            const td2 = document.createElement('td');
            td2.textContent = milk;
            td2.classList.add('order-cell');
            row.appendChild(td2);
            const opts = Array.from(fs.querySelectorAll('input[type="checkbox"]:checked')).map(ch => ch.nextElementSibling.textContent.trim()).join(', ');
            const td3 = document.createElement('td');
            td3.textContent = opts;
            td3.classList.add('order-cell');
            row.appendChild(td3);
            const wishHtml = fs.querySelector('.wish-live').innerHTML;
            const td4 = document.createElement('td');
            td4.innerHTML = wishHtml;
            td4.classList.add('order-cell');
            row.appendChild(td4);
            tbody.appendChild(row);
        });
        table.appendChild(tbody);
        return table;
    }
    
    function showModal() {
        reindex();
        const beverages = Array.from(form.querySelectorAll('fieldset.beverage'));
        const count = beverages.length;
        const word = declensionDrink(count, ['напиток','напитка','напитков']);
        const message = `Вы заказали ${count} ${word}`;
        const overlay = document.createElement('div');
        overlay.classList.add('modal-overlay');
        const modal = document.createElement('div');
        modal.classList.add('modal-window');
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.innerHTML = '&times;';
        closeBtn.classList.add('modal-close');
        closeBtn.addEventListener('click', () => overlay.remove());
        const p = document.createElement('p');
        p.textContent = message;
        p.classList.add('modal-message');
        modal.appendChild(closeBtn);
        modal.appendChild(p);
        modal.appendChild(buildTable(beverages));
        const timeWrapper = document.createElement('div');
        timeWrapper.classList.add('time-wrapper');
        const timeLabel = document.createElement('label');
        timeLabel.textContent = 'Выберите время заказа';
        const timeInput = document.createElement('input');
        timeInput.type = 'time'; timeInput.classList.add('time-input');
        timeWrapper.appendChild(timeLabel);
        timeWrapper.appendChild(timeInput);
        modal.appendChild(timeWrapper);
        const orderBtn = document.createElement('button');
        orderBtn.type = 'button';
        orderBtn.textContent = 'Оформить';
        orderBtn.classList.add('order-button');
        orderBtn.addEventListener('click', () => {
            const selected = timeInput.value;
            if (!selected) return;
            const [hh, mm] = selected.split(':').map(Number);
            const now = new Date();
            const selDate = new Date();
            selDate.setHours(hh, mm, 0, 0);
            if (selDate < now) {
                timeInput.classList.add('time-error');
                alert('Мы не умеем перемещаться во времени. Выберите время позже, чем текущее');
            } else {
                overlay.remove();
            }
        });
        modal.appendChild(orderBtn);
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
    }

    function declensionDrink(n, forms) {
        const abs = Math.abs(n) % 100;
        const last = abs % 10;
        if (abs > 10 && abs < 20) 
            return forms[2];
        if (last > 1 && last < 5) 
            return forms[1];
        if (last === 1) 
            return forms[0];
        return forms[2];
    }
});

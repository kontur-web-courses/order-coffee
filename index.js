(() => {
    'use strict';

    const plural = n => {
        const f = ['напиток', 'напитка', 'напитков'];
        const v = Math.abs(n) % 100,
            v1 = v % 10;
        if (v > 10 && v < 20) return f[2];
        if (v1 > 1 && v1 < 5) return f[1];
        return v1 === 1 ? f[0] : f[2];
    };

    const hl = s =>
        s.replace(
            /(очень\s+нужно|побыстрее|поскорее|быстрее|скорее|срочно)/gi,
            '<b>$1</b>'
        );

    const blocks = () => Array.from(document.querySelectorAll('.beverage'));

    function prepare(b) {
        const ta = b.querySelector('textarea[name="comment"]');
        const out = b.querySelector('.user-text-output');
        const sync = () => (out.innerHTML = hl(ta.value));
        ta.addEventListener('input', sync);
        sync();
        if (!b.querySelector('input[type="radio"]:checked')) {
            const r = b.querySelector('input[type="radio"]');
            if (r) r.checked = true;
        }
        if (!b.querySelector('.remove-button')) {
            const rm = document.createElement('button');
            rm.type = 'button';
            rm.className = 'remove-button';
            rm.textContent = '×';
            b.appendChild(rm);
        }
    }

    function numerate() {
        const many = blocks().length > 1;
        blocks().forEach((b, i) => {
            b.querySelector('.beverage-count').textContent = `Напиток №${i + 1}`;
            b.querySelectorAll('input[type="radio"]').forEach(r => (r.name = `milk-${i}`));
            b.querySelectorAll('input[type="checkbox"]').forEach((c, k) => (c.name = `opt-${i}-${k}`));
            const rm = b.querySelector('.remove-button');
            if (rm) rm.style.visibility = many ? 'visible' : 'hidden';
        });
    }

    function addBlock() {
        const first = blocks()[0];
        const clone = first.cloneNode(true);
        clone.querySelector('select').selectedIndex = 1;
        clone.querySelectorAll('input[type="radio"]').forEach((r, i) => (r.checked = i === 0));
        clone.querySelectorAll('input[type="checkbox"]').forEach(c => (c.checked = false));
        clone.querySelector('textarea[name="comment"]').value = '';
        clone.querySelector('.user-text-output').innerHTML = '';
        prepare(clone);
        document.querySelector('.add-button').parentElement.before(clone);
        numerate();
    }

    const closeModal = () => document.getElementById('modal-overlay')?.remove();

    function openModal() {
        closeModal();

        const ov = document.createElement('div');
        ov.id = 'modal-overlay';
        ov.style = `
      position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;
      justify-content:center;align-items:center;z-index:1000;
    `;

        const dlg = document.createElement('div');
        dlg.style = `
      position:relative;background:#fff;padding:20px 24px;border-radius:8px;
      width:500px;max-width:95vw;box-sizing:border-box;font-family:Arial,sans-serif;
    `;

        const x = document.createElement('button');
        x.type = 'button';
        x.innerHTML = '&times;';
        x.style = `
      position:absolute;top:8px;right:12px;background:transparent;border:none;
      font-size:26px;line-height:1;cursor:pointer;
    `;
        x.addEventListener('click', e => {
            e.stopPropagation();
            closeModal();
        });
        dlg.appendChild(x);

        const h = document.createElement('h3');
        h.textContent = 'Заказ принят!';
        h.style.marginTop = '0';
        dlg.appendChild(h);

        const p = document.createElement('p');
        p.innerHTML = `Вы заказали <b>${blocks().length}</b> ${plural(blocks().length)}.`;
        dlg.appendChild(p);

        const table = document.createElement('table');
        table.style = 'width:100%;border-collapse:collapse;';
        const thead = document.createElement('thead');
        thead.innerHTML = `<tr>
        <th style="text-align:left;border-bottom:1px solid #ccc;">Напиток</th>
        <th style="text-align:left;border-bottom:1px solid #ccc;">Молоко</th>
        <th style="text-align:left;border-bottom:1px solid #ccc;">Дополнительно</th>
        <th style="text-align:left;border-bottom:1px solid #ccc;">Пожелания</th>
      </tr>`;
        table.appendChild(thead);
        const tbody = document.createElement('tbody');

        blocks().forEach(b => {
            const drink = b.querySelector('select').selectedOptions[0].textContent;
            const r = b.querySelector('input[type="radio"]:checked') || b.querySelector('input[type="radio"]');
            const milk = r ? r.parentElement.querySelector('span').textContent : '—';
            const opts = Array.from(b.querySelectorAll('input[type="checkbox"]:checked + span'))
                .map(s => s.textContent.trim()).join(', ') || '—';
            const wish = b.querySelector('.user-text-output').innerHTML || '—';
            const tr = document.createElement('tr');
            [drink, milk, opts, wish].forEach((v, idx) => {
                const td = document.createElement('td');
                td.style = 'padding:6px 12px;vertical-align:top;';
                if (idx === 3) td.innerHTML = v;
                else td.textContent = v;
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        dlg.appendChild(table);

        const d = document.createElement('div');
        d.style = 'margin-top:15px;';
        d.textContent = 'Выберите время заказа: ';
        const t = document.createElement('input');
        t.type = 'time';
        t.style = 'margin-left:8px;';
        d.appendChild(t);
        dlg.appendChild(d);

        const ok = document.createElement('button');
        ok.type = 'button';
        ok.textContent = 'Оформить';
        ok.style = 'margin-top:18px;padding:6px 14px;font-size:15px;';
        ok.onclick = () => {
            const v = t.value;
            if (!v) {
                t.classList.add('error');
                return;
            }
            const [h, m] = v.split(':').map(Number);
            const now = new Date();
            const sel = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);
            if (sel <= now) {
                t.classList.add('error');
                alert('Мы не умеем перемещаться во времени. Выберите время позже, чем текущее');
                return;
            }
            closeModal();
        };
        dlg.appendChild(ok);

        ov.appendChild(dlg);
        document.body.appendChild(ov);

        ov.addEventListener('click', e => {
            if (e.target === ov) closeModal();
        });
    }

    document.addEventListener('click', e => {
        if (e.target.classList.contains('remove-button')) {
            if (blocks().length === 1) return;
            const b = e.target.closest('.beverage');
            if (b) {
                b.remove();
                numerate();
            }
        }
    });

    document.querySelector('.add-button').addEventListener('click', addBlock);
    document.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        openModal();
    });

    prepare(blocks()[0]);
    numerate();
})();

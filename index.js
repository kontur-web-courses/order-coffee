document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const addButton = document.querySelector('.add-button');
    const initialBeverage = document.querySelector('.beverage');
    const submitButton = document.querySelector('.submit-button');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.querySelector('.modal-close');
    const orderTimeInput = document.getElementById('order-time');
    const submitOrderBtn = document.querySelector('.submit-order');
  
    initFirstBeverage();
    setupEventListeners();
  
    function initFirstBeverage() {
      initialBeverage.querySelector('.delete-button').addEventListener('click', deleteBeverage);
      initialBeverage.querySelector('textarea').addEventListener('input', handleNotesInput);
      updateDeleteButtons();
    }
  
    function setupEventListeners() {
      addButton.addEventListener('click', addNewBeverage);
      submitButton.addEventListener('click', showOrderSummary);
      modalClose.addEventListener('click', closeModal);
      modalOverlay.addEventListener('click', closeModalOnOverlayClick);
      submitOrderBtn.addEventListener('click', handleOrderSubmit);
      document.addEventListener('input', handleNotesInput);
    }
  
    function addNewBeverage() {
      const lastBeverage = document.querySelector('.beverage:last-of-type');
      const newBeverage = lastBeverage.cloneNode(true);
      const beverageCount = document.querySelectorAll('.beverage').length + 1;
  
      newBeverage.querySelector('.beverage-count').textContent = `Напиток №${beverageCount}`;
      newBeverage.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.name = `milk-${beverageCount}`;
      });
  
      resetBeverageForm(newBeverage);
      newBeverage.querySelector('.delete-button').addEventListener('click', deleteBeverage);
      newBeverage.querySelector('textarea').addEventListener('input', handleNotesInput);
      addButton.parentElement.before(newBeverage);
      updateDeleteButtons();
    }
  
    function deleteBeverage(e) {
      const beverages = document.querySelectorAll('.beverage');
      if (beverages.length <= 1) return;
  
      e.target.closest('.beverage').remove();
      renumberBeverages();
      updateDeleteButtons();
    }
  
    function renumberBeverages() {
      document.querySelectorAll('.beverage').forEach((beverage, index) => {
        beverage.querySelector('.beverage-count').textContent = `Напиток №${index + 1}`;
        beverage.querySelectorAll('input[type="radio"]').forEach(radio => {
          radio.name = `milk-${index + 1}`;
        });
      });
    }
  
    function resetBeverageForm(beverageForm) {
      beverageForm.querySelector('select').selectedIndex = 1;
      beverageForm.querySelector('input[type="radio"][value="usual"]').checked = true;
      beverageForm.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
      });
      beverageForm.querySelector('textarea').value = '';
      beverageForm.querySelector('.notes-preview').textContent = '';
    }
  
    function updateDeleteButtons() {
      const deleteButtons = document.querySelectorAll('.delete-button');
      deleteButtons.forEach(button => {
        button.style.display = document.querySelectorAll('.beverage').length <= 1 ? 'none' : 'block';
      });
    }
  
    function showOrderSummary(e) {
      e.preventDefault();
      const drinkCount = document.querySelectorAll('.beverage').length;
      document.getElementById('drinks-count').textContent = `Вы заказали ${drinkCount} ${getDrinkWord(drinkCount)}`;
      fillOrderTable();
      modalOverlay.style.display = 'flex';
      orderTimeInput.classList.remove('invalid');
    }
  
    function fillOrderTable() {
      const tableBody = document.querySelector('#order-table tbody');
      tableBody.innerHTML = '';
  
      document.querySelectorAll('.beverage').forEach(beverage => {
        const row = document.createElement('tr');
        
        row.appendChild(createTableCell(
          beverage.querySelector('select').options[beverage.querySelector('select').selectedIndex].text
        ));
        
        row.appendChild(createTableCell(
          getMilkText(beverage.querySelector('input[name^="milk"]:checked').value)
        ));
        
        row.appendChild(createTableCell(
          Array.from(beverage.querySelectorAll('input[name="options"]:checked'))
            .map(checkbox => getOptionText(checkbox.value))
            .join(', ')
        ));
        
        row.appendChild(createTableCell(
          highlightUrgentWords(beverage.querySelector('textarea').value),
          true
        ));
        
        tableBody.appendChild(row);
      });
    }
  
    function createTableCell(content, isHtml = false) {
      const cell = document.createElement('td');
      if (isHtml) {
        cell.innerHTML = content;
      } else {
        cell.textContent = content;
      }
      return cell;
    }
  
    function handleNotesInput(e) {
      if (e.target.classList.contains('notes')) {
        const preview = e.target.closest('.field').querySelector('.notes-preview');
        preview.innerHTML = highlightUrgentWords(e.target.value);
      }
    }
  
    function handleOrderSubmit() {
      const selectedTime = orderTimeInput.value;
      if (!selectedTime) {
        orderTimeInput.classList.add('invalid');
        alert('Пожалуйста, укажите время заказа');
        return;
      }
  
      const now = new Date();
      const [hours, minutes] = selectedTime.split(':');
      const orderTime = new Date();
      orderTime.setHours(parseInt(hours), parseInt(minutes));
  
      if (orderTime < now) {
        orderTimeInput.classList.add('invalid');
        alert('Мы не умеем перемещаться во времени. Выберите время позже, чем текущее');
      } else {
        closeModal();
      }
    }
  
    function closeModal() {
      modalOverlay.style.display = 'none';
    }
  
    function closeModalOnOverlayClick(e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    }
  
    function getDrinkWord(count) {
      const lastTwo = count % 100;
      const lastOne = count % 10;
      
      if (lastTwo >= 11 && lastTwo <= 19) return 'напитков';
      if (lastOne === 1) return 'напиток';
      if (lastOne >= 2 && lastOne <= 4) return 'напитка';
      return 'напитков';
    }
  
    function getMilkText(value) {
      const milkTexts = {
        'usual': 'обычное',
        'no-fat': 'обезжиренное',
        'soy': 'соевое',
        'coconut': 'кокосовое'
      };
      return milkTexts[value] || '';
    }
  
    function getOptionText(value) {
      const optionTexts = {
        'whipped cream': 'взбитые сливки',
        'marshmallow': 'зефирки',
        'chocolate': 'шоколад',
        'cinnamon': 'корица'
      };
      return optionTexts[value] || value;
    }
  
    function highlightUrgentWords(text) {
      const urgentWords = ['срочно', 'быстрее', 'побыстрее', 'скорее', 'поскорее', 'очень нужно'];
      return text.split(/\b/).map(word => {
        const lowerWord = word.toLowerCase();
        return urgentWords.some(urgent => lowerWord.includes(urgent)) 
          ? `<b>${word}</b>` 
          : word;
      }).join('');
    }
  });
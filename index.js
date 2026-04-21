let drinkCount = 1;

document.querySelector('.add-button').addEventListener('click', () => {
  drinkCount++;
  
  const forms = document.querySelectorAll('.beverage');
  const firstForm = forms[0];
  const newForm = firstForm.cloneNode(true);
  
  newForm.querySelector('.beverage-count').textContent = `Напиток №${drinkCount}`;
  
  const milkRadios = newForm.querySelectorAll('input[type="radio"]');
  milkRadios.forEach(radio => {
    radio.name = `milk${drinkCount}`;
  });
  
  firstForm.parentNode.insertBefore(newForm, document.querySelector('.add-button').parentNode);
  
  updateRemoveButtons();
});

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('remove-button')) {
    const forms = document.querySelectorAll('.beverage');
    if (forms.length > 1) {
      e.target.closest('.beverage').remove();
      updateRemoveButtons();
    }
  }
});

function updateRemoveButtons() {
  const forms = document.querySelectorAll('.beverage');
  forms.forEach(form => {
    const btn = form.querySelector('.remove-button');
    if (btn) {
      if (forms.length === 1) {
        btn.disabled = true;
        btn.style.cursor = 'not-allowed';
        btn.style.opacity = '0.5';
      } else {
        btn.disabled = false;
        btn.style.cursor = 'pointer';
        btn.style.opacity = '1';
      }
    }
  });
}

updateRemoveButtons();

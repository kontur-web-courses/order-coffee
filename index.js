document.querySelectorAll(".del_form").forEach(b => b.addEventListener("click", () => {
    const form = b.closest('.beverage');
    let currentCount = document.querySelectorAll('.beverage').length;

    if (currentCount > 1) {
        form.remove();
    }
}))
const modal_window = document.querySelectorAll(".submit-button");
modal_window.addEventListener("click", () => {
    
})
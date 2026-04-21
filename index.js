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
        const addButton = document.querySelector(".add-button");
        f.insertBefore(newBeverage, addButton.parentElement);
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".custom-btn");
    let cart = [];

    buttons.forEach((button) => {
        button.textContent = "Add to Cart 🛍️";

        button.addEventListener("click", (e) => {
            const card = e.target.closest(".product-card");
            const name = card.querySelector(".product-name").textContent;
            const price = card.querySelector(".product-price").textContent;

            cart.push({ name, price });

            button.textContent = "Added! 💖";
            setTimeout(() => {
                button.textContent = "Add to Cart ";
            }, 1200);

            alert(`🎀 Added "${name}" (${price}) to your cart!\nTotal items in cart: ${cart.length}`);
        });
    });
});
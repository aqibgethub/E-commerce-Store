let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", function() {

    const name = this.dataset.name;
    const price = Number(this.dataset.price);

    let existing = cart.find(item => item.name === name);

    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
  });
});
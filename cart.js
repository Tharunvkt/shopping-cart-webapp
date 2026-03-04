document.addEventListener("DOMContentLoaded", function () {

  const cartContainer = document.getElementById("cart-container");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    cartContainer.innerHTML = "<h2>Your cart is empty</h2>";
    return;
  }

  let total = 0;

  cart.forEach((product, index) => {
    total += product.price;

    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;

    cartContainer.appendChild(card);
  });

  const totalElement = document.createElement("h2");
  totalElement.innerText = "Total: ₹" + total;
  cartContainer.appendChild(totalElement);
});

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}
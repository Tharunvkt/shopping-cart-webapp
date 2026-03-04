const container = document.getElementById("product-container");
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

const products = [
  { id: 1, name: "Watch", price: 1000, image: "images/watch.jpg" },
  { id: 2, name: "Shoes", price: 2000, image: "images/shoes.jpg" },
  { id: 3, name: "Headphones", price: 1500, image: "images/headphones.jpg" },
  { id: 4, name: "T-Shirt", price: 800, image: "images/tshirt.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart() {
  if (!cartItems || !totalEl) return; // check if elements exist

  localStorage.setItem("cart", JSON.stringify(cart));

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      cart.splice(index, 1);
      updateCart();
    });

    li.appendChild(removeBtn);
    cartItems.appendChild(li);
  });

  totalEl.textContent = `Total: ₹${total}`;
}

// render products
products.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("product-card");

  card.innerHTML = `
    <img src="${product.image}" width="200">
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <button>Add to Cart</button>
  `;

  card.querySelector("button").addEventListener("click", () => {
    cart.push(product);
    updateCart();
    alert(`${product.name} added to cart!`);
  });

  container.appendChild(card);
});

// initial cart render
updateCart();
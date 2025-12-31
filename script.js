let total = 0;
const cart = document.getElementById("cart");
const totalText = document.getElementById("total");

function addToCart(plant, price) {
  const li = document.createElement("li");
  li.textContent = `${plant} - $${price}`;
  cart.appendChild(li);

  total += price;
  totalText.textContent = `Total: $${total}`;
}

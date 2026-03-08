const productListcontainer = document.getElementById("product-list");
const emptyMessage = document.getElementById("empty-message");
const amountDiv = document.getElementById("total-amount");
const price = document.getElementById("price");

// make product list array

let productList = [
  { id: 1, name: "Product 1", price: 54.99 },
  { id: 2, name: "Product 2", price: 78.99 },
  { id: 3, name: "Product 3", price: 99.99 },
  { id: 4, name: "Product 4", price: 67.99 },
];

productList.forEach((product) => {
  const productdiv = document.createElement("div");
  productdiv.classList.add("product");
  productdiv.innerHTML = `
            <span>${product.name}- $${product.price.toFixed(2)}</span>
            <button data-id =${product.id}>Add to cart </button>
      `;
  productListcontainer.appendChild(productdiv);
});

let cartList = JSON.parse(localStorage.getItem("cart-items")) || [];

if (cartList.length !== 0) {
  emptyMessage.classList.add("hidden");
}

cartList.forEach((p) => {
  const div = document.createElement("div");
  div.classList.add("cart-product");

  div.innerHTML = `
           <span>${p.name}- $${p.price.toFixed(2)}</span>
           <button item-id = ${p.id}>remove</button>
          `;
  document.getElementById("cart-list").appendChild(div);
});

// function call of total price of the items
calcTotalPrice();

productListcontainer.addEventListener("click", (e) => {
  console.log(e.target);
  if (e.target.tagName === "BUTTON") {
    console.log("Button clicked", e.target);
    const productId = parseInt(e.target.getAttribute("data-id"));

    const product = productList.find((p) => {
      if (p.id === productId) {
        return p;
      }
    });

    cartList.push(product);
    localStorage.setItem("cart-items", JSON.stringify(cartList));
    //   /call addToCart function
    addToCart(product);
  }
});

function addToCart(product) {
  emptyMessage.classList.add("hidden");
  // push the product into cart array.

  const div = document.createElement("div");
  div.classList.add("cart-product");

  div.innerHTML = `
           <span>${product.name}- $${product.price.toFixed(2)}</span>
           <button item-id = ${product.id}>remove</button>
          `;
  document.getElementById("cart-list").appendChild(div);

  // function call of total price of the items
  calcTotalPrice();
}

function calcTotalPrice() {
  const initialAmount = 0;
  const totalAmount = cartList.reduce(
    (accumulator, currentValue) => accumulator + currentValue.price,
    initialAmount,
  );

  amountDiv.classList.remove("hidden");
  price.innerText = `Total: $${totalAmount.toFixed(2)}`;
}

// remove from cart list
document.getElementById("cart-list").addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    console.log("clicked", e.target);

    const id = parseInt(e.target.getAttribute("item-id"));
    const newCartList = cartList.filter((p) => {
      if (p.id !== id) {
        return p;
      }
    });
    cartList = newCartList;
    localStorage.setItem("cart-items", JSON.stringify(cartList));
    e.target.parentElement.remove();
    calcTotalPrice();
    if (cartList.length === 0) {
      emptyMessage.classList.remove("hidden");
    }
  }
});

document.getElementById("check-out").addEventListener("click", () => {
  alert("You checkout successfully!!!");
});

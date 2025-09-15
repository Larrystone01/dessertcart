let arr = [
  {
    id: "Waffle",
    price: "$6.50",
    name: "Waffle",
    image_url: "./images/image-waffle-desktop.jpg",
  },
  {
    id: "Brulee",
    price: "$7.00",
    name: "Creme Brulee",
    image_url: "./images/image-creme-brulee-desktop.jpg",
  },
  {
    id: "Macaron",
    price: "$8.00",
    name: "Macaron",
    image_url: "./images/image-macaron-desktop.jpg",
  },
  {
    id: "Tiramisu",
    price: "$5.50",
    name: "Tiramisu",
    image_url: "./images/image-tiramisu-desktop.jpg",
  },
  {
    id: "Baklava",
    price: "$4.00",
    name: "Pistachio-Baklava",
    image_url: "./images/image-baklava-desktop.jpg",
  },
  {
    id: "Pie",
    price: "$5.00",
    name: "Lemon-Meringue-Pie",
    image_url: "./images/image-cake-desktop.jpg",
  },
  {
    id: "Cake",
    price: "$4.50",
    name: "Cake",
    image_url: "./images/image-cake-desktop.jpg",
  },
  {
    id: "Brownie",
    price: "$5.50",
    name: "Salted Caramel Brownie",
    image_url: "./images/image-brownie-desktop.jpg",
  },
  {
    id: "Panna-cotta",
    price: "$6.50",
    name: "Vanilla Panna Cotta",
    image_url: "./images/image-panna-cotta-desktop.jpg",
  },
];
// const addToCartButton = document.querySelectorAll(".add-to-cart");
let cartArray = [];
function renderDesserts() {
  const desserts = arr.map((dessert) => {
    const inCart = cartArray.find((item) => item.id === dessert.id);
    const quantity = inCart ? inCart.qty : 0;
    return `<div class="card relative">
                <img src="${
                  dessert.image_url
                }" alt="" class=" border-2 rounded-lg ${
      inCart ? "border-orange-500" : "border-transparent"
    }" />
               ${
                 cartArray.some((item) => item.id === dessert.id)
                   ? ` <div class="flex items-center justify-between bg-red-600 text-white px-4 py-2 rounded-full shadow-lg w-32 absolute bottom-[80px] right-[30%]">
                     <button class="minus" data-id="${dessert.id}">
                       <i class="ti ti-minus text-white border rounded-full"></i>
                     </button>
                     <span class="font-bold">${quantity}</span>
                     <button class="plus" data-id="${dessert.id}">
                       <i class="ti ti-plus text-white border rounded-full"></i>
                     </button>
                   </div>`
                   : `<div>
                     <a
                       href="#"
                       class="add-to-cart flex gap-2 border border-black rounded-full py-2 px-3 bg-white hover:bg-orange-500 transition-colors duration-1000 absolute bottom-[80px] right-[30%]" data-id="${dessert.id}"
                     >
                       <img src="./images/icon-add-to-cart.svg" alt=""class="" />
                       <p>Add to Cart</p>
                     </a>
                   </div>`
               }
                <p class="text-sm mt-[30px] dessert-id">${dessert.id}</p>
                <h3 class="font-bold">${dessert.name}</h3>
                <p class="text-orange-700 font-bold">${dessert.price}</p>
              </div>`;
  });
  document.getElementById("grid-con").innerHTML = desserts.join("");
  attachCartButtonEvents();
  attachIncrementDecrementEvents();
}

renderDesserts();

function attachCartButtonEvents() {
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const dessertName = button.dataset.id;
      const existingItem = cartArray.find((item) => item.id === dessertName);
      if (!existingItem) {
        const dessert = arr.find((item) => item.id === dessertName);
        if (dessert) {
          cartArray.push({ ...dessert, qty: 1 });
          renderDesserts();
          renderCart();
          updateCartCount();
        }
      }
    });
  });
}

function renderCart() {
  const addedItems = document.getElementById("added-items");
  const emptyCart = document.querySelector(".empty-cart");
  if (cartArray.length === 0) {
    emptyCart.style.display = "flex";
    addedItems.innerHTML = "";
  } else {
    emptyCart.style.display = "none";
    addedItems.innerHTML = cartArray
      .map((item) => {
        const unitPrice = parseFloat(item.price.replace("$", ""));
        const total = (unitPrice * item.qty).toFixed(2);
        return `
          <div class="carted-items flex justify-between border-b border-gray-300 py-3">
            <div class="cart-details">
              <h3 class="dessert-name font-bold">${item.name}</h3>
              <div class="flex gap-4">
                <span class="text-[hsl(14_86%_42%)] font-bold"> ${
                  item.qty
                }x</span>
                <span class="text-[hsl(14_25%_72%)]"> @&dollar;${unitPrice.toFixed(
                  2
                )}</span>
                <span class="text-[hsl(7_20%_60%)]"> $${total}</span>
              </div>
            </div>
            <button class="text-[hsl(7_20%_60%)] cancel-btn rounded-full border w-6 h-6 flex items-center justify-center" data-id="${
              item.id
            }">
              <img src="./images/icon-remove-item.svg" class=""/>
            </button>
          </div>
        `;
      })
      .join("");

    const total = cartArray.reduce((sum, item) => {
      return sum + parseFloat(item.price.slice(1)) * item.qty;
    }, 0);
    const orderTotal = document.createElement("div");
    orderTotal.className = "order-total flex justify-between py-[20px]";
    const orderText = document.createElement("p");
    orderText.textContent = "Order Total";
    const totalPrice = document.createElement("h1");
    totalPrice.classList.add("font-bold");
    totalPrice.innerHTML = `$${total.toFixed(2)}`;

    const carbonNeutral = document.createElement("div");
    carbonNeutral.className =
      "bg-[#FFFAF0] flex justify-center items-center py-[10px] px-[15px] text-[12px] rounded-[5px] gap-2";
    const carbonImg = document.createElement("img");
    carbonImg.src = "./images/icon-carbon-neutral.svg";
    const carbonText = document.createElement("p");
    carbonText.innerHTML = `This is a <span class="font-bold">carbon-neutral</span> delivery`;
    carbonNeutral.appendChild(carbonImg);
    carbonNeutral.appendChild(carbonText);

    const confirmOrder = document.createElement("button");
    confirmOrder.className =
      "btn btn-primary bg-[hsl(12_20%_44%)] py-2 px-[30px] mt-5 rounded-[20px] w-full text-white cursor-pointer bg-red-600 confirm-order";
    confirmOrder.textContent = "Confirm Order";

    orderTotal.appendChild(orderText);
    orderTotal.appendChild(totalPrice);
    addedItems.appendChild(orderTotal);
    addedItems.appendChild(carbonNeutral);
    addedItems.appendChild(confirmOrder);
  }
  attachCancelEvents();
}

function attachCancelEvents() {
  const cancelButtons = document.querySelectorAll(".cancel-btn");

  cancelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const dessertId = button.dataset.id;
      const index = cartArray.findIndex((item) => item.id === dessertId);
      if (index !== -1) {
        cartArray.splice(index, 1);
        renderDesserts(); // Update dessert cards (to show add-to-cart again)
        renderCart(); // Refresh cart
        updateCartCount();
      }
    });
  });
}

function attachIncrementDecrementEvents() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const dessertId = card.querySelector(".dessert-id").textContent;
    const plusBtn = card.querySelector(".plus");
    const minusBtn = card.querySelector(".minus");

    if (plusBtn) {
      plusBtn.addEventListener("click", () => {
        const cartItem = cartArray.find((item) => item.id === dessertId);
        if (cartItem) {
          cartItem.qty++;
          renderDesserts(); // Refresh UI
          renderCart(); // Optional, if you're showing cart details
          updateCartCount();
        }
      });
    }

    if (minusBtn) {
      minusBtn.addEventListener("click", () => {
        const cartItem = cartArray.find((item) => item.id === dessertId);
        if (cartItem && cartItem.qty > 1) {
          cartItem.qty--;
        } else {
          // Remove from cart if qty is 1 and user clicks minus
          const index = cartArray.findIndex((item) => item.id === dessertId);
          if (index !== -1) cartArray.splice(index, 1);
        }

        renderDesserts();
        renderCart();
        updateCartCount();
      });
    }
  });
}

function updateCartCount() {
  const cartCount = cartArray.reduce((total, item) => total + item.qty, 0);
  document.querySelector(".num-of-added-items").textContent = `(${cartCount})`;
}

// const confirmOrder = document.querySelector(".confirm-order");

// confirmOrder.addEventListener("click", () => {
//   const orderModal = document.querySelector(".order-modal-body");
//   const orderSummary = document.querySelector(".order-summary");
//   cartArray.forEach((item) => {
//     orderSummary.innerHTML = `
//       <div class="flex justify-between">
//         <div class="flex">
//           <img src="${item.image_url}"
//           <div>
//             <h4>${item.name}</h4>
//             <div>
//               <span>${item.qty}x</span>
//               <span>${item.price}x</span>
//             </div>
//           </div>
//         </div>
//         <p>$${total}</p>
//       </div>
//     `;
//   });
// });

document.addEventListener("click", (e) => {
  const orderModal = document.getElementById("orderModal");
  const orderSummary = document.querySelector(".order-summary");
  let summary = "";
  if (e.target && e.target.classList.contains("confirm-order")) {
    const totalPrice = cartArray.reduce((sum, item) => {
      return sum + parseFloat(item.price.slice(1)) * item.qty;
    }, 0);
    cartArray.forEach((item) => {
      total = (item.qty * parseFloat(item.price.replace("$", ""))).toFixed(2);
      summary += `
      <div class="flex justify-between border-b border-gray-200 py-2">
        <div class="flex gap-3">
          <div class="flex justify-center items-center">
            <img src="${item.image_url}" class="w-[40px] h-[40px] rounded"/>
          </div>
          <div class="flex flex-col justify-center">
            <h4>${item.name}</h4>
            <div class="flex gap-4">
              <span class="text-[hsl(14_86%_42%)] text-bold">${item.qty}x</span>
              <span class="text-[hsl(14_25%_72%)]">${item.price}</span>
            </div>
          </div>
        </div>
        <p class="text-[hsl(7_20%_60%)]">$${total}</p>
      </div>
    `;
    });

    summary += `
  <div class="grandtotal flex justify-between items-center mt-4">
    <p class="text-[12px]">Order Total</p>
    <h1 class="text-[20px] font-bold">$${totalPrice.toFixed(2)}</h1>
  </div>
`;
    orderSummary.innerHTML = summary;
    orderModal.classList.remove("hidden");
  }
});

// Mobile Desgin

function updateImagesBasedOnScreen() {
  const isMobile = window.innerWidth <= 768;

  arr = arr.map((item) => {
    if (isMobile) {
      return {
        ...item,
        image_url: item.image_url.replace("-desktop", "-mobile"),
      };
    } else {
      return {
        ...item,
        image_url: item.image_url.replace("-mobile", "-desktop"),
      };
    }
  });

  renderDesserts(); // re-render with updated images
}

updateImagesBasedOnScreen();

const startNewOrder = document.getElementById("start-new-order");

startNewOrder.addEventListener("click", () => {
  orderModal.classList.add("hidden");
  cartArray = [];

  renderDesserts();
  updateCartCount();
  renderCart();
});

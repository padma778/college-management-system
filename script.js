// PRODUCTS

const products = [

    {
        id: 1,
        name: "Elegant Saree",
        price: 799,
        icon: "🥻"
    },

    {
        id: 2,
        name: "Designer Kurti",
        price: 599,
        icon: "👗"
    },

    {
        id: 3,
        name: "Fashion Handbag",
        price: 899,
        icon: "👜"
    },

    {
        id: 4,
        name: "Stylish Shoes",
        price: 999,
        icon: "👟"
    },

    {
        id: 5,
        name: "Gold Necklace",
        price: 499,
        icon: "📿"
    },

    {
        id: 6,
        name: "Casual Dress",
        price: 699,
        icon: "👚"
    }

];


// CART

let cart = [];


// DISPLAY PRODUCTS

function displayProducts() {

    const productList =
        document.getElementById("product-list");

    productList.innerHTML = "";


    products.forEach(function(product) {

        productList.innerHTML += `

            <div class="product-card">

                <div class="product-icon">
                    ${product.icon}
                </div>

                <h3>
                    ${product.name}
                </h3>

                <p class="price">
                    ₹${product.price}
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>

        `;

    });

}


// ADD TO CART

function addToCart(productId) {

    const product =
        products.find(function(item) {

            return item.id === productId;

        });


    const existingProduct =
        cart.find(function(item) {

            return item.id === productId;

        });


    if (existingProduct) {

        existingProduct.quantity++;

    }

    else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            icon: product.icon,

            quantity: 1

        });

    }


    displayCart();


    alert(
        product.name +
        " added to cart!"
    );

}


// DISPLAY CART

function displayCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const cartTotal =
        document.getElementById("cart-total");


    if (cart.length === 0) {

        cartItems.innerHTML =
            `<p class="empty">
                Your cart is empty.
            </p>`;

    }

    else {

        cartItems.innerHTML = "";


        cart.forEach(function(item) {

            cartItems.innerHTML += `

                <div class="cart-row">

                    <div>

                        <strong>
                            ${item.icon}
                            ${item.name}
                        </strong>

                        <p>
                            ₹${item.price}
                            ×
                            ${item.quantity}
                        </p>

                    </div>


                    <div>

                        <strong>
                            ₹${item.price * item.quantity}
                        </strong>

                        <button
                            onclick="removeFromCart(${item.id})"
                        >
                            Remove
                        </button>

                    </div>

                </div>

            `;

        });

    }


    // TOTAL ITEMS

    let totalItems = 0;

    cart.forEach(function(item) {

        totalItems += item.quantity;

    });


    // TOTAL PRICE

    let totalPrice = 0;

    cart.forEach(function(item) {

        totalPrice +=
            item.price * item.quantity;

    });


    cartCount.innerText = totalItems;

    cartTotal.innerText = totalPrice;

}


// REMOVE PRODUCT

function removeFromCart(productId) {

    cart = cart.filter(function(item) {

        return item.id !== productId;

    });


    displayCart();

}


// CHECKOUT

document
    .getElementById("checkout-form")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            if (cart.length === 0) {

                alert(
                    "Please add a product to cart first."
                );

                return;

            }


            const name =
                document.getElementById("name").value;


            alert(
                "Thank you " +
                name +
                "! Your order has been placed successfully."
            );


            cart = [];


            displayCart();


            document
                .getElementById("checkout-form")
                .reset();

        }
    );


// START WEBSITE

displayProducts();

displayCart();
/*** ============================
     CAR DETAILS & MODAL DISPLAY
================================= */
$(document).ready(function () {
    // Car info shown in modal when "Details" button is clicked
    const carDetails = {
      1: "Miles: 10,000 | Fuel: Petrol | Engine: 1.6L | MOT: Valid | A subcompact SUV offering practicality and affordability, and fuel efficiency. Stock: 5",
      2: "Miles: 15,000 | Fuel: Hybrid | Engine: 2.0L | MOT: Valid | A midsize sedan known for its blend of daily practicality, excellent driving manners, and outstanding overall quality with a spacious interior and modern tech. Stock: 3",
      3: "Miles: 12,000 | Fuel: Hybrid | Engine: 2.5L | MOT: Valid | A fuel-efficient evolution of the midsize sedan, with a hybrid drivetrain as standard with advanced safety features. Stock: 6",
      4: "Miles: 8,000 | Fuel: Petrol | Engine: 1.4L | MOT: Valid | A subcompact SUV that offers space, equipment, and safety features, and modern design. Stock: 4",
      5: "Miles: 20,000 | Fuel: Petrol | Engine: 2.0L | MOT: Valid | A sporty hatchback combining performance and practicality. Stock: 7",
      6: "Miles: 18,000 | Fuel: Petrol | Engine: 2.4L | MOT: Valid | A rugged crossover designed for off-road adventures. Stock: 4",
      7: "Miles: 10,000 | Fuel: Petrol | Engine: 1.8L | MOT: Valid | A sporty and refined crossover with upscale interior and excellent handling. Stock: 5",
      8: "Miles: 14,000 | Fuel: Petrol | Engine: 2.2L | MOT: Valid | A compact SUV with rugged styling and city-friendly comfort, ideal for weekend getaways and urban driving. Stock: 3",
      9: "Miles: 2,000 | Fuel: Electric | Engine: Dual Motor | MOT: Valid | A sleek, high-performance electric sedan combining luxury, speed, and quattro all-wheel drive. Stock: 2"
    };

    $(".details-btn").click(function () {
        const button = $(this);
        const carId = button.data("car");
        const carTitle = $(`#car${carId} h2`).text();
        const originalText = button.text();

        button.addClass("loading").text("Loading...");

        setTimeout(() => {
            button.removeClass("loading").text(originalText);
            $("#modal-title").text(carTitle);
            $("#modal-description").text(carDetails[carId]);
            $("#modal").fadeIn(); // Show modal with car info
        }, 1500);
    });

    $(".close").click(function () {
        $("#modal").fadeOut(); // Close modal
    });
});

/*** ========================
     IMAGE SLIDESHOW PER CAR
=========================== */
$(document).ready(function () {
    const carImages = {
        1: ["images/img1.1.jpg", "images/img1.2.jpg", "images/img1.3.jpg"],
        2: ["images/img2.1.jpg", "images/img2.2.jpg", "images/img2.3.jpg"],
        3: ["images/img3.1.jpg", "images/img3.2.jpg", "images/img3.3.jpg"],
        4: ["images/img4.1.jpg", "images/img4.2.jpg", "images/img4.3.jpg"],
        5: ["images/img5.1.jpg", "images/img5.2.jpg", "images/img5.3.jpg"],
        6: ["images/img6.1.jpg", "images/img6.2.jpg", "images/img6.3.jpg"],
        7: ["images/img7.1.jpg", "images/img7.2.jpg", "images/img7.3.jpg"],
        8: ["images/img8.1.jpg", "images/img8.2.jpg", "images/img8.3.jpg"],
        9: ["images/img9.1.jpg", "images/img9.2.jpg", "images/img9.3.jpg"]
    };

    let currentSlide = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };

    function updateSlide(carId) {
        $(`#car${carId} .car-image`).attr("src", carImages[carId][currentSlide[carId]]);
    }

    // Next button
    window.nextSlide = function (carId) {
        currentSlide[carId] = (currentSlide[carId] + 1) % carImages[carId].length;
        updateSlide(carId);
    };

    // Prev button
    window.prevSlide = function (carId) {
        currentSlide[carId] = (currentSlide[carId] - 1 + carImages[carId].length) % carImages[carId].length;
        updateSlide(carId);
    };
});

/*** ======================
     COMING SOON ROTATOR
========================= */
$(document).ready(function () {
    let index = 0;
    const slides = $('.coming-slide');

    function showSlide() {
        slides.hide();
        index = (index + 1) % slides.length;
        slides.eq(index).fadeIn();
    }

    showSlide(); // Show first
    setInterval(showSlide, 5000); // Rotate every 5 seconds
});

/*** ===========================
     USER ACCOUNT POPUP MODAL
============================= */
$(document).ready(function () {
    const modal = $("#accountModal");
    const createForm = $("#createForm");
    const loginForm = $("#loginForm");
    const switchToLogin = $("#switchToLogin");
    const switchToCreate = $("#switchToCreate");
    const formTitle = $("#formTitle");

    // Show modal after 5 mins if not logged in
    if (!localStorage.getItem("account_created")) {
        setTimeout(() => {
            modal.fadeIn();
        }, 300000); // 300000 ms = 5 min
    }

    // Close modal
    $(".account-close").click(function () {
        modal.fadeOut();
    });

    // Switch between login and create
    switchToLogin.click(function () {
        createForm.hide();
        loginForm.show();
        formTitle.text("Log In");
        switchToLogin.hide();
        switchToCreate.show();
    });

    switchToCreate.click(function () {
        loginForm.hide();
        createForm.show();
        formTitle.text("Create Account");
        switchToLogin.show();
        switchToCreate.hide();
    });

    // Email validation
    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Phone validation (UK format)
    function validatePhone(phone) {
        return /^07\d{9}$/.test(phone);
    }

    // Create account
    createForm.submit(function (e) {
        e.preventDefault();

        const name = $("#name").val().trim();
        const surname = $("#surname").val().trim();
        const email = $("#email").val().trim();
        const phone = $("#phone").val().trim();
        const password = $("#password").val();

        if (!validateEmail(email)) {
            alert("Please enter a valid email.");
            return;
        }

        if (!validatePhone(phone)) {
            alert("Phone number should start with 07 and be 11 digits.");
            return;
        }

        // Save to localStorage
        localStorage.setItem("account_created", "true");
        localStorage.setItem("account_email", email);
        localStorage.setItem("account_password", password);

        alert("Account created successfully!");
        modal.fadeOut();
    });

    // Login
    loginForm.submit(function (e) {
        e.preventDefault();

        const email = $("#loginEmail").val().trim();
        const password = $("#loginPassword").val();
        const savedEmail = localStorage.getItem("account_email");
        const savedPassword = localStorage.getItem("account_password");

        if (!validateEmail(email)) {
            alert("Please enter a valid email.");
            return;
        }

        if (email === savedEmail && password === savedPassword) {
            localStorage.setItem("account_created", "true");
            alert("Logged in successfully!");
            modal.fadeOut();
        } else {
            alert("Invalid email or password.");
        }
    });
});

/*** =====================
     SHOPPING CART SYSTEM
======================== */
let cart = [];

// Add car to cart
function addToCart(carId, carName, carPrice) {
    const existingItem = cart.find(item => item.id === carId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: carId, name: carName, price: carPrice, quantity: 1 });
    }

    updateCartUI();
    saveCartToStorage();
    showCartPopup(); // Visual feedback
}

// Update cart UI on page
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    cartItems.innerHTML = '';

    let total = 0;
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <span>${item.name}</span>
            <span>$${item.price.toLocaleString()}</span>
            <span>Qty: ${item.quantity}</span>
            <button onclick="removeFromCart(${item.id})">×</button>
        `;
        cartItems.appendChild(itemElement);
        total += item.price * item.quantity;
    });

    cartTotal.textContent = `Total: $${total.toLocaleString()}`;
}

// Remove car from cart
function removeFromCart(carId) {
    cart = cart.filter(item => item.id !== carId);
    updateCartUI();
    saveCartToStorage();
}

// Toggle cart modal
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Save cart
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Pop-up on add
function showCartPopup() {
    const popup = document.getElementById("cart-popup");
    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 2500);
}

// Init cart
$(document).ready(function () {
    loadCartFromStorage();

    $(".add-to-cart-btn").click(function () {
        const carId = $(this).data('car');
        const carName = $(this).data('name');
        const carPrice = parseInt($(this).data('price'));
        addToCart(carId, carName, carPrice);
    });
});

/*** ======================
     CHECKOUT PAGE SCRIPT
========================= */
$(document).ready(function () {
    // Load cart items on checkout page
    function loadCartItems() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            const cart = JSON.parse(savedCart);
            const cartItemsContainer = $('#checkout-cart-items');
            let total = 0;

            $('#cart-count').text(cart.reduce((sum, item) => sum + item.quantity, 0));
            cartItemsContainer.empty();

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                cartItemsContainer.append(`
                    <div class="checkout-cart-item">
                        <span>${item.name} (Qty: ${item.quantity})</span>
                        <span>$${itemTotal.toLocaleString()}</span>
                    </div>
                `);
            });

            $('#checkout-cart-total').text(`Total: $${total.toLocaleString()}`);
        }
    }

    loadCartItems(); // Run on load

    // Prefill form from localStorage
    if (localStorage.getItem("checkoutData")) {
        const savedData = JSON.parse(localStorage.getItem("checkoutData"));
        $("#fullName").val(savedData.fullName);
        $("#email").val(savedData.email);
        $("#phone").val(savedData.phone);
        $("#address").val(savedData.address);
        $("#city").val(savedData.city);
        $("#postcode").val(savedData.postcode);
        $("#payment").val(savedData.payment);
    }

    // Checkout form submission
    $("#checkoutForm").submit(function (event) {
        event.preventDefault();
        let isValid = true;

        $("input, select").each(function () {
            if (!$(this).val()) {
                isValid = false;
                $(this).css("border", "2px solid red");
            } else {
                $(this).css("border", "1px solid #ccc");
            }
        });

        if (!isValid) {
            alert("Please fill out all required fields correctly.");
            return;
        }

        const checkoutData = {
            fullName: $("#fullName").val(),
            email: $("#email").val(),
            phone: $("#phone").val(),
            address: $("#address").val(),
            city: $("#city").val(),
            postcode: $("#postcode").val(),
            payment: $("#payment").val()
        };
        localStorage.setItem("checkoutData", JSON.stringify(checkoutData));

        alert("Purchase completed successfully!");
        localStorage.removeItem('cart');
        $("#checkoutForm")[0].reset();
        loadCartItems(); // Refresh cart
    });
});

// Select network buttons
const networkButtons = document.querySelectorAll(".network-card button");

networkButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const networkName = button.textContent.replace("Buy ", "");

        window.location.href = "buy-data.html?network=" + networkName;

    });

});
// Get selected network and bundle from URL
const urlParams = new URLSearchParams(window.location.search);

const selectedNetwork = urlParams.get("network");
const selectedBundle = urlParams.get("bundle");

const networkSelect = document.getElementById("network");
const bundleSelectFromUrl = document.getElementById("bundle");

if (networkSelect && selectedNetwork) {
    networkSelect.value = selectedNetwork;
}

if (bundleSelectFromUrl && selectedBundle) {
    bundleSelectFromUrl.value = selectedBundle;
}
// Display selected bundle price
const bundleSelect = document.getElementById("bundle");
const bundlePrice = document.getElementById("bundle-price");
const networkSelectForPrice = document.getElementById("network");

const networkPrices = {
    "mtn": {
        "1GB": 2.50,
        "2GB": 5.00,
        "5GB": 12.50,
        "10GB": 25.00
    },

    "telecel": {
        "1GB": 3.50,
        "2GB": 7.00,
        "5GB": 17.50,
        "10GB": 35.00
    },

    "at": {
        "1GB": 3.00,
        "2GB": 6.00,
        "5GB": 15.00,
        "10GB": 30.00
    }
};

function updateBundlePrice() {

    if (!bundleSelect || !bundlePrice || !networkSelectForPrice) {
        return;
    }

    const network = networkSelectForPrice.value.trim().toLowerCase();
    const bundle = bundleSelect.value;

    const price = networkPrices[network]?.[bundle] || 0;

    bundlePrice.textContent = "GH₵" + price.toFixed(2);
}

if (bundleSelect && networkSelectForPrice) {

    bundleSelect.addEventListener("change", updateBundlePrice);

    networkSelectForPrice.addEventListener("change", updateBundlePrice);

    updateBundlePrice();
}
// Payment method selection

const paymentMethod = document.getElementById("payment-method");

const paymentInfo = document.getElementById("payment-info");

if (paymentMethod && paymentInfo) {

    paymentMethod.addEventListener("change", function() {

        const method = paymentMethod.value;

        if (method === "MTN MoMo") {

            paymentInfo.textContent = "You selected MTN Mobile Money.";

        } else if (method === "Telecel Cash") {

            paymentInfo.textContent = "You selected Telecel Cash.";

        } else if (method === "AT Money") {

            paymentInfo.textContent = "You selected AT Money.";

        } else {

            paymentInfo.textContent = "";

        }

        paymentInfo.style.display = method ? "block" : "none";

    });

}
// Update order summary
function updateOrderSummary() {

    const network = document.getElementById("network");
    const bundle = document.getElementById("bundle");
    const phone = document.getElementById("phone");
    const payment = document.getElementById("payment-method");

    const summaryNetwork = document.getElementById("summary-network");
    const summaryBundle = document.getElementById("summary-bundle");
    const summaryPhone = document.getElementById("summary-phone");
    const summaryPayment = document.getElementById("summary-payment");
    const summaryTotal = document.getElementById("summary-total");

    if (!network || !bundle || !phone || !payment) {
        return;
    }

    const prices = {
        "mtn": {
            "1GB": 2.50,
            "2GB": 5.00,
            "5GB": 12.50,
            "10GB": 25.00
        },

        "telecel": {
            "1GB": 3.50,
            "2GB": 7.00,
            "5GB": 17.50,
            "10GB": 35.00
        },

        "at": {
            "1GB": 3.00,
            "2GB": 6.00,
            "5GB": 15.00,
            "10GB": 30.00
        },

        "airteltigo": {
            "1GB": 3.00,
            "2GB": 6.00,
            "5GB": 15.00,
            "10GB": 30.00
        }
    };

    const networkKey = network.value.trim().toLowerCase();

    const price = prices[networkKey]?.[bundle.value] || 0;

    summaryNetwork.textContent = network.value || "Not selected";

    summaryBundle.textContent = bundle.value || "Not selected";

    summaryPhone.textContent = phone.value || "Not entered";

    summaryPayment.textContent = payment.value || "Not selected";

    summaryTotal.textContent = "GH₵" + price.toFixed(2);

}

// Listen for customer changes

const summaryInputs = [
    "network",
    "bundle",
    "phone",
    "payment-method"
];

summaryInputs.forEach(function(id) {

    const input = document.getElementById(id);

    if (input) {

        input.addEventListener("input", updateOrderSummary);

        input.addEventListener("change", updateOrderSummary);

    }

});

updateOrderSummary();
// Admin Dashboard Statistics

function updateAdminDashboard() {

    const totalOrders = document.getElementById("admin-total-orders");
    const pendingOrders = document.getElementById("admin-pending-orders");
    const completedOrders = document.getElementById("admin-completed-orders");
    const totalRevenue = document.getElementById("admin-revenue");

    // Check whether we are on the admin page
    if (!totalOrders) {
        return;
    }

    // Get customer orders
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    let pending = 0;
    let completed = 0;
    let revenue = 0;

    orders.forEach(function(order) {

        if (order.status === "Pending Payment") {
            pending++;
        }

        if (order.status === "Completed") {
            completed++;
            revenue += Number(order.amount);
        }

    });

    // Display statistics
    totalOrders.textContent = orders.length;

    pendingOrders.textContent = pending;

    completedOrders.textContent = completed;

    totalRevenue.textContent = revenue.toFixed(2);

}

// Run dashboard function
updateAdminDashboard();
// Save customer orders
const purchaseForm = document.getElementById("purchase-form");

if (purchaseForm) {

    purchaseForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const network = document.getElementById("network").value;
        const bundle = document.getElementById("bundle").value;
        const phone = document.getElementById("phone").value.trim();
        const payment = document.getElementById("payment-method").value;
        const customerName = document.getElementById("customer-name").value.trim();

        const prices = {
    "mtn": {
        "1GB": 2.50,
        "2GB": 5.00,
        "5GB": 12.50,
        "10GB": 25.00
    },

    "telecel": {
        "1GB": 3.50,
        "2GB": 7.00,
        "5GB": 17.50,
        "10GB": 35.00
    },

    "at": {
        "1GB": 3.00,
        "2GB": 6.00,
        "5GB": 15.00,
        "10GB": 30.00
    },

    "airteltigo": {
        "1GB": 3.00,
        "2GB": 6.00,
        "5GB": 15.00,
        "10GB": 30.00
    }
};

const networkKey = network.trim().toLowerCase();

const amount = prices[networkKey] && prices[networkKey][bundle];

        const phoneNumber = phone.replace(/[\s-]/g, "");
        const phonePattern = /^(0\d{9}|233\d{9})$/;

        if (!customerName || !network || !bundle || !payment) {
            alert("Please fill in all required fields.");
            return;
        }
            

        if (!phonePattern.test(phoneNumber)) {
            alert("Please enter a valid Ghana phone number.");
            return;
        }
        if (amount === undefined) {
    alert("Invalid network or data bundle selected.");
    return;
}

        const order = {
            reference: "KDD" + Date.now(),
            name: customerName,
            network: network,
            bundle: bundle,
            phone: phoneNumber,
            payment: payment,
            amount: amount,
            status: "Pending Payment",
            date: new Date().toLocaleString()
        };

        const orders = JSON.parse(localStorage.getItem("orders")) || [];

        orders.push(order);
        localStorage.setItem("orders", JSON.stringify(orders));

// Redirect customer to confirmation page
window.location.href = "confirmation.html?reference=" + order.reference;

    });

}
// Selected order filter
let activeOrderFilter = "all";

// Display all customer orders
function displayOrders() {

    const ordersList = document.getElementById("orders-list");

    if (!ordersList) return;

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const searchTerm = document.getElementById("order-search")?.value.toLowerCase().trim() || "";

    const filteredOrders = orders.filter(function(order) {

        const matchesSearch =
            (order.name || "").toLowerCase().includes(searchTerm) ||
            (order.phone || "").toLowerCase().includes(searchTerm) ||
            (order.reference || "").toLowerCase().includes(searchTerm);

        const matchesFilter =
            activeOrderFilter === "all" ||
            order.status === activeOrderFilter;

        return matchesSearch && matchesFilter;

    });

    if (filteredOrders.length === 0) {

        ordersList.innerHTML = orders.length === 0
            ? "<p>No orders found yet.</p>"
            : "<p>No matching orders found.</p>";

        return;
    }

    ordersList.innerHTML = "";

    filteredOrders.forEach(function(order) {

        const orderCard = document.createElement("div");

        orderCard.className = "order-card";

        orderCard.innerHTML = `
            <h3>Order Reference: ${order.reference}</h3>
            <p>Customer: ${order.name || "Not provided"}</p>
            <p>Phone: ${order.phone}</p>
            <p>Network: ${order.network}</p>
            <p>Bundle: ${order.bundle}</p>
            <p>Payment: ${order.payment}</p>
            <p>Amount: GH₵${Number(order.amount).toFixed(2)}</p>

            <p>Status:
                <span class="status-badge ${order.status === "Completed" ? "completed" : "pending"}">
                    ${order.status}
                </span>
            </p>

            ${order.status !== "Completed" ? `
                <button onclick="completeOrder('${order.reference}')">
                    Mark as Completed
                </button>
            ` : `
                <button disabled class="completed-button">
                    Order Completed ✓
                </button>
            `}

            <p>Date: ${order.date}</p>
        `;

        ordersList.appendChild(orderCard);

    });

}


// Display the five most recent customer orders
function displayRecentOrders() {

    const recentOrdersList = document.getElementById("recent-orders-list");

    if (!recentOrdersList) return;

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const recentOrders = orders.slice(-5).reverse();

    if (recentOrders.length === 0) {
        recentOrdersList.innerHTML = "<p>No recent orders yet.</p>";
        return;
    }

    recentOrdersList.innerHTML = "";

    recentOrders.forEach(function(order) {

        const orderCard = document.createElement("div");

        orderCard.className = "recent-order-card";

        orderCard.innerHTML = `
            <h3>${order.name || "Customer"}</h3>
            <p>Phone: ${order.phone}</p>
            <p>Network: ${order.network}</p>
            <p>Bundle: ${order.bundle}</p>
            <p>Amount: GH₵${Number(order.amount).toFixed(2)}</p>

            <p>Status:
                <span class="status-badge ${order.status === "Completed" ? "completed" : "pending"}">
                    ${order.status}
                </span>
            </p>

            <p>Date: ${order.date}</p>
        `;

        recentOrdersList.appendChild(orderCard);

    });

}
document.addEventListener("DOMContentLoaded", function() {

    const orderSearch = document.getElementById("order-search");

    if (orderSearch) {
        orderSearch.addEventListener("input", displayOrders);
    }

    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            activeOrderFilter = button.dataset.filter;

            filterButtons.forEach(function(btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            displayOrders();
            

        });

    });

    displayOrders();
    displayRecentOrders();

});
// Mark an order as completed
function completeOrder(reference) {

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const order = orders.find(function(item) {
        return item.reference === reference;
    });

    if (!order) {
        alert("Order not found!");
        return;
    }

    order.status = "Completed";

    localStorage.setItem("orders", JSON.stringify(orders));

    displayOrders();
    displayRecentOrders();
    updateAdminDashboard();

    alert("Order marked as completed successfully!");
}
// Display customer order confirmation

function displayOrderConfirmation() {

    const confirmationDetails = document.getElementById("confirmation-details");

    if (!confirmationDetails) {
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);

    const reference = urlParams.get("reference");

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const order = orders.find(function(item) {
        return item.reference === reference;
    });

    if (!order) {
        confirmationDetails.textContent = "Order not found. Please check your reference number.";
        return;
    }

    const details = [
        ["Order Reference: ", order.reference],
        ["Customer Name: ", order.name],
        ["Phone Number: ", order.phone],
        ["Network: ", order.network],
        ["Data Bundle: ", order.bundle],
        ["Payment Method: ", order.payment],
        ["Amount: ", "GH₵" + Number(order.amount).toFixed(2)],
        ["Payment Status: ", order.status],
        ["Order Date: ", order.date]
    ];

    confirmationDetails.innerHTML = "";

    details.forEach(function(detail) {

        const paragraph = document.createElement("p");

        paragraph.textContent = detail[0] + detail[1];

        confirmationDetails.appendChild(paragraph);

    });

}

// Run confirmation page function
displayOrderConfirmation();
// Customer Order Tracking

const trackingForm = document.getElementById("tracking-form");

if (trackingForm) {

    trackingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const reference = document.getElementById("tracking-reference").value.trim();

        const trackingResult = document.getElementById("tracking-result");

        const orders = JSON.parse(localStorage.getItem("orders")) || [];

        const order = orders.find(function(item) {
            return item.reference.toLowerCase() === reference.toLowerCase();
        });

        if (!order) {
            trackingResult.innerHTML = `
                <p style="color: red; margin-top: 20px;">
                    Order not found. Please check your reference number.
                </p>
            `;
            return;
        }

        const statusClass = order.status === "Completed"
    ? "completed-status"
    : "pending-status";

trackingResult.innerHTML = `
    <h3>Order Found!</h3>

    <p><strong>Reference:</strong> ${order.reference}</p>
    <p><strong>Customer:</strong> ${order.name}</p>
    <p><strong>Network:</strong> ${order.network}</p>
    <p><strong>Bundle:</strong> ${order.bundle}</p>
    <p><strong>Amount:</strong> GH₵${Number(order.amount).toFixed(2)}</p>

    <p>
        <strong>Status:</strong>
        <span class="${statusClass}">${order.status}</span>
    </p>
`;

    });

}
// Mobile Hamburger Menu
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function() {

        mainNav.classList.toggle("active");

        const isOpen = mainNav.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after clicking a navigation link
    mainNav.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            mainNav.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

}// KD Data Hub Preloader
window.addEventListener("load", function() {

    const preloader = document.getElementById("preloader");

    if (preloader) {
        preloader.classList.add("hide-preloader");
    }

});
// KD Data Hub - Light, Dark and System Theme

(function() {

    const themeButton = document.getElementById("theme-toggle");
    const root = document.documentElement;

    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    let currentTheme = localStorage.getItem("kd-theme-mode") || "system";

    // Apply the selected theme
    function applyTheme() {

        let activeTheme = currentTheme;

        if (currentTheme === "system") {
            activeTheme = systemTheme.matches ? "dark" : "light";
        }

        root.setAttribute("data-theme", activeTheme);

        if (themeButton) {

            if (currentTheme === "light") {
                themeButton.textContent = "☀️";
                themeButton.title = "Light Mode";
            } else if (currentTheme === "dark") {
                themeButton.textContent = "🌙";
                themeButton.title = "Dark Mode";
            } else {
                themeButton.textContent = "📱";
                themeButton.title = "System Mode";
            }

        }

    }

    // Change between System, Light and Dark
    if (themeButton) {

        themeButton.addEventListener("click", function() {

            if (currentTheme === "system") {
                currentTheme = "light";
            } else if (currentTheme === "light") {
                currentTheme = "dark";
            } else {
                currentTheme = "system";
            }

            localStorage.setItem("kd-theme-mode", currentTheme);

            applyTheme();

        });

    }

    // Follow the device theme when System Mode is selected
    systemTheme.addEventListener("change", function() {

        if (currentTheme === "system") {
            applyTheme();
        }

    });

    // Apply theme when the page opens
    applyTheme();

})();
// KD Data Hub - Service Worker Registration

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./service-worker.js")
            .then(function(registration) {
                console.log("KD Data Hub app is ready!", registration);
            })
            .catch(function(error) {
                console.log("Service Worker registration failed:", error);
            });

    });

}
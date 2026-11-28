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

// Save customer orders
const purchaseForm = document.getElementById("purchase-form");

if (purchaseForm) {

    purchaseForm.addEventListener("submit", async function(event) {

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

        if (typeof window.saveOrderToFirestore !== "function") {
    alert("Order system is not ready. Please refresh the page and try again.");
    return;
}

try {
    await window.saveOrderToFirestore(order);

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    window.location.href = "confirmation.html?reference=" + order.reference;

} catch (error) {
    console.error("Error saving order to Firebase:", error);

    alert("We could not save your order. Please check your internet connection and try again.");
}

    });

}

function renderConfirmationOrder(confirmationDetails, order) {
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

// Display customer order confirmation
async function displayOrderConfirmation() {

    const confirmationDetails = document.getElementById("confirmation-details");

    if (!confirmationDetails) {
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const reference = urlParams.get("reference");

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    let order = orders.find(function(item) {
        return item.reference === reference;
    });

    if (!order && reference && typeof window.findOrderInFirestore === "function") {
        try {
            order = await window.findOrderInFirestore(reference);
        } catch (error) {
            console.error("Error loading confirmation from Firestore:", error);
        }
    }

    if (!order) {
        confirmationDetails.textContent = "Order not found. Please check your reference number.";
        return;
    }

    renderConfirmationOrder(confirmationDetails, order);

}

displayOrderConfirmation();

// Customer Order Tracking
const trackingForm = document.getElementById("tracking-form");

if (trackingForm) {

    trackingForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const reference = document.getElementById("tracking-reference").value.trim();
        const trackingResult = document.getElementById("tracking-result");

        const orders = JSON.parse(localStorage.getItem("orders")) || [];
        let order = orders.find(function(item) {
            return item.reference.toLowerCase() === reference.toLowerCase();
        });

        if (!order && reference && typeof window.findOrderInFirestore === "function") {
            try {
                order = await window.findOrderInFirestore(reference);
            } catch (error) {
                console.error("Error tracking order in Firestore:", error);
            }
        }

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
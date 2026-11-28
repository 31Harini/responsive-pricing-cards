
// Get the billing buttons
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// Get all prices and billing labels
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to change the billing period
function setPeriod(period) {

    // Update all prices
    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    // Update billing labels
    units.forEach(function(unit) {
        if (period === "monthly") {
            unit.textContent = "per month";
        } else {
            unit.textContent = "per year";
        }
    });

    // Update active button appearance
    monthlyButton.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active",
        period === "yearly"
    );

    // Update accessibility state
    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );
}

// Monthly button click
monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button click
yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Show monthly prices when page opens
setPeriod("monthly");


const billingToggle = document.getElementById("billingToggle");
const prices = document.querySelectorAll(".price");
const planButtons = document.querySelectorAll(".plan-btn");

// Switch between monthly and yearly pricing
billingToggle.addEventListener("change", function () {
  prices.forEach(function (price) {
    if (billingToggle.checked) {
      price.innerHTML =
        price.dataset.yearly + ' <span>/ year</span>';
    } else {
      price.innerHTML =
        price.dataset.monthly + ' <span>/ month</span>';
    }
  });
});

// Handle pricing plan selection
planButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const planName = button.textContent.replace("Choose ", "");
    const priceCard = button.closest(".pricing-card");
    const price = priceCard.querySelector(".price").textContent;

    alert("You selected the " + planName + " plan. Price: " + price);
  });
});

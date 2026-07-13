document.addEventListener("DOMContentLoaded", () => {
  const totalElement = document.querySelector(".total");
  const quantityElements = document.querySelectorAll(".quantity");

  const getCardPrice = (card) => {
    const priceText = card.querySelector(".unit-price").textContent;
    return Number(priceText.replace(/[^0-9.-]+/g, ""));
  };

  const updateTotal = () => {
    let total = 0;

    document.querySelectorAll(".card").forEach((card) => {
      const quantity = Number(
        card.querySelector(".quantity").textContent.trim(),
      );
      const price = getCardPrice(card);
      total += quantity * price;
    });

    totalElement.textContent = `${total} $`;
  };

  const changeQuantity = (card, step) => {
    const quantityElement = card.querySelector(".quantity");
    const currentQuantity = Number(quantityElement.textContent.trim());
    const nextQuantity = Math.max(0, currentQuantity + step);

    quantityElement.textContent = String(nextQuantity);
    updateTotal();
  };

  const removeCard = (card) => {
    card.closest(".card-body").remove();
    updateTotal();
  };

  quantityElements.forEach((element) => {
    const current = Number(element.textContent.trim());
    if (!current || current < 1) {
      element.textContent = "1";
    }
  });

  document.addEventListener("click", (event) => {
    const plusButton = event.target.closest(".fa-plus-circle");
    if (plusButton) {
      changeQuantity(plusButton.closest(".card"), 1);
      return;
    }

    const minusButton = event.target.closest(".fa-minus-circle");
    if (minusButton) {
      changeQuantity(minusButton.closest(".card"), -1);
      return;
    }

    const deleteButton = event.target.closest(".fa-trash-alt");
    if (deleteButton) {
      removeCard(deleteButton.closest(".card"));
      return;
    }

    const heartButton = event.target.closest(".fa-heart");
    if (heartButton) {
      heartButton.classList.toggle("liked");
    }
  });

  updateTotal();
});

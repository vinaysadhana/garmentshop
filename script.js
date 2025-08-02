document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("billing-form");
  const output = document.getElementById("bill-output");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = this.customerName.value;
      const item = this.item.value;
      const quantity = parseInt(this.quantity.value);
      const price = parseFloat(this.price.value);
      const total = quantity * price;

      output.innerHTML = `
        <h3>Bill Summary</h3>
        <p><strong>Customer:</strong> ${name}</p>
        <p><strong>Item:</strong> ${item}</p>
        <p><strong>Quantity:</strong> ${quantity}</p>
        <p><strong>Total:</strong> $${total.toFixed(2)}</p>
      `;
    });
  }
});
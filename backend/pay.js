document.getElementById("payBtn").addEventListener("click", async () => {
    const amount = document.getElementById("amountInput").value;

    if (!amount || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    const paymentData = {
        email: "customer@example.com",
        amount: Number(amount)   // dynamic amount
    };

    const response = await fetch("http://localhost:5000/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentData)
    });

    const result = await response.json();
    const { authorization_url } = result.data;

    // Redirect to Paystack Checkout
    window.location.href = authorization_url;
});

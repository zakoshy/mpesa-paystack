import axios from "axios";

export const initializePayment = async (req, res) => {
    try {
        const { email, amount } = req.body;

        const response = await axios.post(
            "https://api.paystack.co/transaction/initialize",
            {
                email,
                amount: amount * 100,       // convert to kobo/cents
                currency: "KES",
                channels: ["card", "mobile_money"],
                callback_url: "http://localhost:5000/api/payment/callback"  // <-- ADDED
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        return res.json({
            status: true,
            message: "Payment initialized",
            data: response.data.data
        });

    } catch (error) {
        console.error(error.response?.data);

        return res.status(500).json({
            status: false,
            message: "Payment initialization failed",
            error: error.response?.data
        });
    }
};



export const verifyPayment = async (req, res) => {
    try {
        const { reference } = req.params;

        const response = await axios.get(
            `https://api.paystack.co/transaction/verify/${reference}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                }
            }
        );

        res.json(response.data);

    } catch (err) {
        res.status(500).json({
            status: false,
            message: "Verification error",
            error: err.response?.data
        });
    }
};

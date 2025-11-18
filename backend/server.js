import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios"; // ensure axios is imported
import { initializePayment, verifyPayment } from "./controllers/paymentController.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.post("/api/pay", initializePayment);
app.get("/api/verify/:reference", verifyPayment);

app.listen(process.env.PORT, () =>
    console.log(`Server running on port ${process.env.PORT}`)
);



app.get("/api/payment/callback", async (req, res) => {
    try {
        const reference = req.query.reference;

        // verify payment using Paystack API
        const verify = await axios.get(
            `https://api.paystack.co/transaction/verify/${reference}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
                }
            }
        );

        const status = verify.data.data.status;

        if (status === "success") {
            // Redirect back to your frontend page
            return res.redirect("http://localhost:5500/index.html?payment=success");
        } else {
            return res.redirect("http://localhost:5500/index.html?payment=failed");
        }
    } catch (error) {
        console.error(error);
        return res.redirect("http://localhost:5500/index.html?payment=failed");
    }
});

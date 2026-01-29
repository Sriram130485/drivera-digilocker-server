import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get("/", (req, res) => {
  res.send("DigiLocker Backend Running 🚀");
});

app.get("/api/digilocker/callback", (req, res) => {
  const { code, state } = req.query;

  console.log("Callback received:");
  console.log("code:", code);
  console.log("state:", state);

  res.redirect(
    "https://www.driivera.buzz/digilocker-success?status=success"
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

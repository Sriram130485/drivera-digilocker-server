import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Normalize multiple slashes in URL paths (e.g., //api/... -> /api/...)
app.use((req, res, next) => {
  const originalUrl = req.url;
  const normalizedUrl = req.url.replace(/\/{2,}/g, '/');
  if (originalUrl !== normalizedUrl) {
    console.log(`Normalized URL from "${originalUrl}" to "${normalizedUrl}"`);
    req.url = normalizedUrl;
  }
  next();
});

const PORT = process.env.PORT || 4000;

app.get("/", (req, res) => {
  res.send("DigiLocker Backend Running 🚀");
});


app.get("/api/digilocker/initiate", (req, res) => {
  // Redirect to DigiLocker authorization endpoint if env vars are set
  const { DIGILOCKER_AUTH_URL, DIGILOCKER_CLIENT_ID, DIGILOCKER_REDIRECT_URI } = process.env;
  if (DIGILOCKER_AUTH_URL && DIGILOCKER_CLIENT_ID && DIGILOCKER_REDIRECT_URI) {
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: DIGILOCKER_CLIENT_ID,
      redirect_uri: DIGILOCKER_REDIRECT_URI,
    });
    const redirectUrl = `${DIGILOCKER_AUTH_URL.replace(/\/+$/, '')}?${params.toString()}`;
    console.log(`Redirecting to DigiLocker auth: ${redirectUrl}`);
    return res.redirect(redirectUrl);
  }

  // Fallback response when env vars not configured
  res.json({ message: 'DigiLocker initiate endpoint is available. Configure DIGILOCKER_AUTH_URL, DIGILOCKER_CLIENT_ID and DIGILOCKER_REDIRECT_URI to enable redirect.' });
});

app.get("/api/digilocker/callback", (req, res) => {
  const { code, state } = req.query;

  console.log("Callback received:");
  console.log("code:", code);
  console.log("state:", state);

  res.redirect("https://www.driivera.buzz");

});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

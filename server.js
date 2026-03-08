const express = require("express");
const path = require("path");


const AIRTABLE_TOKEN = "AIRTABLE_TOKEN=pata9udNmAySPpFbK.d2f1166af79e0bc48927b26b72cdd390973cb6247577ebc1c571ff6737e6d485";
const AIRTABLE_BASE_ID = "app0sZcdXUhARBrSu";
const AIRTABLE_TABLE_NAME = "Leads";

const app = express();
const PORT = process.env.PORT || 4173;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post("/api/contact", async (req, res) => {
  const {
    Name,
    Email,
    "Phone Number": phoneNumber,
    "Company Name": companyName,
    "Video Type": videoType,
  } = req.body || {};

  // Validate required fields
  if (!Name || !Email || !companyName || !videoType) {
    return res.status(400).json({
      ok: false,
      error: "Missing required fields",
    });
  }

  const fields = {
    Name,
    Email,
    "Phone Number": phoneNumber || "",
    "Company Name": companyName,
    "Video Type": videoType,
  };

  try {
    const response = await fetch(
      `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(
        AIRTABLE_TABLE_NAME
      )}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${AIRTABLE_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          records: [{ fields }],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        ok: false,
        error: "Airtable error",
        status: response.status,
        details: data,
      });
    }

    return res.json({
      ok: true,
      message: "Lead added successfully",
      airtable: data,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      ok: false,
      error: "Server error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
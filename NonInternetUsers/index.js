import express from "express";
import axios from "axios";
import csv from "csv-parser";
import dotenv from "dotenv";
import twilio from "twilio";
import { Readable } from "stream";

dotenv.config();

const app = express();
app.use(express.json());

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const SHEET_URL = "https://docs.google.com/spreadsheets/d/1zaGjYNT31nfUS7ArtwqPXSN-InqkhG457EU3a9AbKjE/export?format=csv";

//  Fetch sheet
const getSheetData = async () => {
  const response = await axios.get(SHEET_URL);

  return new Promise((resolve, reject) => {
    const results = [];

    Readable.from(response.data)
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", () => resolve(results))
      .on("error", reject);
  });
};

//  Find destination
const findDestination = (data, destination) => {
  return data.find(
    (row) =>
      row["destination"]?.toLowerCase() === destination.toLowerCase()
  );
};

// API
app.post("/send-tourism-sms", async (req, res) => {
  const { phone, destination } = req.body;

  try {
    const data = await getSheetData();
    const result = findDestination(data, destination);

    if (!result) {
      return res.status(404).json({ error: "Destination not found" });
    }

    const finalMessage = `
Welcome to ${result["destination"]} 
Places: ${result["places to visit"]}
Cuisine: ${result["cuisine"]}
Products: ${result["products"]}
    `;

    await client.messages.create({
      body: finalMessage,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone,
    });

    res.json({ success: true, message: finalMessage });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
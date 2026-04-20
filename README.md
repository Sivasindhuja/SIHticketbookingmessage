# SMS-Based Tourism Information System (SIH Prototype)

## Overview

This repository contains my contribution to a Smart India Hackathon project.

I designed and built a backend system that delivers tourism information via SMS for users without internet access. The focus was on creating a simple and reliable flow that works on basic mobile phones.

---

## What I Built

* Developed an API to send destination-based SMS messages
* Integrated Google Sheets as a data source (via CSV)
* Connected backend with Twilio API for SMS delivery
* Implemented data fetching, parsing, and matching logic
* Generated QR codes to link with the web prototype

---

## System Flow

1. Receive destination and phone number
2. Fetch tourism data from Google Sheets
3. Match destination (case-insensitive)
4. Format a clean SMS message
5. Send SMS using Twilio

---

## Tech Stack

* Backend: Node.js, Express.js
* Data Handling: Axios, CSV Parser
* SMS Service: Twilio API
* Data Source: Google Sheets (CSV-based)
* Utilities: QR Code generation (npm)

---

## Key Implementation Details

* Used public CSV export of Google Sheets for quick data access
* Implemented stream-based CSV parsing
* Designed a clean API endpoint for triggering SMS
* Handled errors for missing destination, invalid input, and API failures
* Structured SMS content for readability on basic devices

---

## API Example

POST `/send-tourism-sms`

```json
{
  "phone": "+919XXXXXXXXX",
  "destination": "Vizag"
}
```

---

## Screenshots

### System Flow

![System Flow](./images/Screenshot%202026-04-20%20222516.png)

### SMS Output

![SMS Output](./images/Screenshot%202026-04-20%20222552.png)

### Ticket with QR Code

![Ticket QR](./images/Screenshot%202026-04-20%20222614.png)

---

## Prototype

https://cosmic-bring-77871269.figma.site/

---

## Status

Prototype built for Smart India Hackathon.

---

## Future Improvements

* Scheduled SMS updates
* Multi-language support
* Move to PostgreSQL for scalability
* Add SMS-based feedback collection

---

## Summary

This module focuses on extending a digital tourism platform to non-internet users by delivering relevant information through SMS, with an emphasis on simplicity and usability.

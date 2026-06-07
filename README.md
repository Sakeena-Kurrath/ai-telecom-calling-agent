# AI Telecom Calling Platform

## Overview

AI Telecom Calling Platform is a full-stack web application that automates outbound cold-calling campaigns using AI Voice Agents.

Users can upload customer contact lists through Excel/CSV files, store contacts in MongoDB, start calling campaigns, and track call statuses and logs through a centralized dashboard.

The platform integrates with Omnidimension Voice AI to perform automated promotional and sales calls.

---

## Features

* Upload contacts using Excel/CSV files
* Store contacts in MongoDB
* View and manage contacts
* Start AI-powered calling campaigns
* Omnidimension Voice AI integration
* Call status tracking
* Call logs management
* Dashboard analytics

---

## Tech Stack

### Frontend

* React.js
* React Router
* Axios
* Tailwind CSS
* Lucide React

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### External Service

* Omnidimension Voice AI API

---

## Project Structure

```text
ai-calling-platform
│
├── backend
│   ├── models
│   ├── routes
│   ├── services
│   ├── uploads
│   ├── server.js
│   └── .env
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd ai-calling-platform
```

### Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file:

```env
MONGO_URI=mongodb://127.0.0.1:27017/ai-calling

OMNIDIM_API_KEY=YOUR_API_KEY

AGENT_ID=YOUR_AGENT_ID
```

Start backend:

```bash
node server.js
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

Backend runs on:

```text
http://localhost:5000
```

---

## Usage

### Step 1: Upload Contacts

Upload a CSV/Excel file with the format:

```csv
name,phone
John,+919999999999
Mary,+918888888888
```

Contacts are stored in MongoDB.

---

### Step 2: View Contacts

Navigate to the Contacts page to view uploaded contacts and their current status.

Possible statuses:

```text
pending
completed
failed
```

---

### Step 3: Start Campaign

Navigate to Campaigns and click:

```text
Start Calling
```

The system:

1. Retrieves all pending contacts
2. Sends contact numbers to Omnidimension
3. Initiates AI-powered calls
4. Updates call status
5. Saves call logs

---

### Step 4: View Call Logs

Navigate to Call Logs to monitor call activity and results.

---

## Workflow

```text
Upload Contacts
        ↓
Store in MongoDB
        ↓
View Contacts
        ↓
Start Campaign
        ↓
Omnidimension Voice AI
        ↓
Call Processing
        ↓
Update Status
        ↓
Save Call Logs
```

---

## Limitations

Live call execution requires an active Omnidimension account with sufficient telephony balance.

The application successfully integrates with Omnidimension APIs and handles contact management, campaign execution, and call tracking.

---

## Future Improvements

* Real-time analytics
* Call recording support
* Campaign scheduling
* Lead scoring
* CRM integration
* AI-generated call summaries

---

## Author

Sakeena Kurrath



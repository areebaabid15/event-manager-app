# 🎟️ Event Manager — Full Stack Web App

A full-stack event management web application with two separate interfaces — an **Attendee portal** for browsing and booking events, and a password-protected **Organizer dashboard** for managing events — built with Node.js, Express, SQLite, and EJS.

---

## 📌 Overview

This app allows event organisers to create, edit, publish, and delete events, while attendees can browse published events and book tickets in real time. Ticket quantities update live as bookings are made.

---

## ✨ Features

### 👥 Attendee Portal (`/attendee`)
- Browse all published events sorted by date
- View individual event details including pricing and availability
- Book full-price and concession tickets with live availability checking
- Real-time ticket quantity updates after each booking

### 🛠️ Organizer Dashboard (`/organizer`)
- Password-protected login with session management
- View all published events and drafts separately
- Create new draft events with default placeholder values
- Edit event title, description, date, pricing, and ticket quantities
- Publish drafts or delete events
- Update site name and description via settings page

---

## 🏗️ Architecture

| Layer | Technology |
|---|---|
| Server | Node.js + Express |
| Templating | EJS |
| Database | SQLite3 |
| Styling | Bootstrap + Bootstrap Icons |
| Sessions | express-session |
| Environment | dotenv |

### Database Schema
```
users          → user_id, user_name
email_accounts → email_account_id, email_address, user_id (FK)
site_settings  → id, name, description (single row)
events         → id, title, description, event_date, pricing, quantities, published status
bookings       → id, event_id (FK), attendee_name, ticket counts, booked_at
```

---

## 🚀 How to Run

### 1. Clone the repo
```bash
git clone https://github.com/areebaabid15/event-manager-app.git
cd event-manager-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env
```
Open `.env` and set your values:
```
SESSION_SECRET=any_random_string
ORGANIZER_PASSWORD=your_chosen_password
```

### 4. Build the database
```bash
npm run build-db
```

### 5. Start the server
```bash
npm start
```

Visit `http://localhost:3000` in your browser.

---

## 🔐 Organizer Access

Go to `http://localhost:3000/organizer/login` and enter the password you set in your `.env` file under `ORGANIZER_PASSWORD`.

---

## 📁 Project Structure

```
📦 event-manager-app
 ┣ 📜 index.js             # App entry point
 ┣ 📜 db_schema.sql        # Database schema and seed data
 ┣ 📜 .env.example         # Environment variable template
 ┣ 📜 package.json
 ┣ 📂 routes/
 ┃  ┣ attendee.js          # Attendee browsing and booking routes
 ┃  ┣ organizer.js         # Organizer dashboard and auth routes
 ┃  ┗ users.js             # User management routes
 ┣ 📂 views/
 ┃  ┣ index.ejs            # Landing page
 ┃  ┣ login.ejs            # Organizer login page
 ┃  ┣ 📂 attendee/
 ┃  ┃  ┣ home.ejs          # Event listing
 ┃  ┃  ┗ events.ejs        # Event detail + booking form
 ┃  ┗ 📂 organizer/
 ┃     ┣ home.ejs          # Dashboard
 ┃     ┣ edit_event.ejs    # Event editor
 ┃     ┗ settings.ejs      # Site settings
 ┗ 📂 public/
    ┗ main.css             # Custom styles
```

---

## 🛠️ Tech Stack

`Node.js` `Express` `SQLite3` `EJS` `Bootstrap` `express-session` `dotenv`

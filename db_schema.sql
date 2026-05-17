-- Enable foreign key support
PRAGMA foreign_keys=ON;

BEGIN TRANSACTION;

-- Users table (optional for extension/demo purposes)
CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_name TEXT NOT NULL
);

-- Email accounts (linked to users)
CREATE TABLE IF NOT EXISTS email_accounts (
    email_account_id INTEGER PRIMARY KEY AUTOINCREMENT,
    email_address TEXT NOT NULL,
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- Site settings (single row, id = 1 enforced)
CREATE TABLE IF NOT EXISTS site_settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT NOT NULL,
    description TEXT NOT NULL
);

-- Default site settings
INSERT INTO site_settings (id, name, description)
VALUES (1, 'Event Manager', 'Your one-stop event booking platform')
ON CONFLICT(id) DO NOTHING;

-- Events table
CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    event_date TEXT NOT NULL,
    full_price REAL NOT NULL,
    full_qty INTEGER NOT NULL,
    concession_price REAL NOT NULL,
    concession_qty INTEGER NOT NULL,
    published INTEGER DEFAULT 0, -- 0 = draft, 1 = published
    published_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_id INTEGER,
    attendee_name TEXT NOT NULL,
    full_tickets INTEGER DEFAULT 0,
    concession_tickets INTEGER DEFAULT 0,
    booked_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id)
);

-- Demo users
INSERT INTO users (user_name) VALUES ('Simon Star');
INSERT INTO users (user_name) VALUES ('Dianne Dean');
INSERT INTO users (user_name) VALUES ('Harry Hilbert');

-- Demo emails
INSERT INTO email_accounts (email_address, user_id) VALUES ('simon@gmail.com', 1); 
INSERT INTO email_accounts (email_address, user_id) VALUES ('simon@hotmail.com', 1); 
INSERT INTO email_accounts (email_address, user_id) VALUES ('dianne@yahoo.co.uk', 2); 

COMMIT;

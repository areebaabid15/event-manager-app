const express = require("express");
const router = express.Router();


// Middleware to restrict access to organizer routes.
// redirects user to login page if the user is not authenticated.
function requireLogin(req, res, next) {
    if (req.session.isOrganizer) {
        next();
    } else {
        res.redirect('/organizer/login');
    }
}


//  GET /organizer - organizer dashboard
router.get("/", requireLogin, (req, res, next) => {
    const getSettings = "SELECT * FROM site_settings LIMIT 1;";
    const getPublished = "SELECT * FROM events WHERE published = 1;";
    const getDrafts = "SELECT * FROM events WHERE published = 0;";

    global.db.get(getSettings, [], function (err, settings) {
        if (err) return next(err);
        if (!settings) settings = { name: "Event Manager", description: "Manage your events" };

        global.db.all(getPublished, [], function (err, publishedEvents) {
            if (err) return next(err);
            global.db.all(getDrafts, [], function (err, draftEvents) {
                if (err) return next(err);

                res.render("organizer/home", {
                    settings,
                    publishedEvents,
                    draftEvents
                });
            });
        });
    });
});


 // POST /organizer/create - Create a new draft event
router.post("/create", (req, res, next) => {
    const query = `
        INSERT INTO events (
            title, description, event_date,
            full_price, full_qty,
            concession_price, concession_qty,
            published, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'));
    `;

    const defaultValues = [
        "Untitled Event", "No description", "2025-12-31 18:00:00",
        10.0, 50, 5.0, 20, 0
    ];

    global.db.run(query, defaultValues, function (err) {
        if (err) return next(err);
        const newEventId = this.lastID;
        res.redirect(`/organizer/edit/${newEventId}`);
    });
});


// GET /organizer/edit/:id - Load Edit Event Page
 
router.get("/edit/:id", (req, res, next) => {
    const query = "SELECT * FROM events WHERE id = ?";
    global.db.get(query, [req.params.id], function (err, event) {
        if (err) return next(err);
        if (!event) return res.status(404).send("Event not found");
        res.render("organizer/edit_event", { event });
    });
});


 // POST /organizer/save-event - to save event updates

router.post("/save-event", (req, res, next) => {
    const {
        event_id, title, description, event_date,
        full_price, full_qty,
        concession_price, concession_qty
    } = req.body;

    const query = `
        UPDATE events SET
            title = ?, description = ?, event_date = ?,
            full_price = ?, full_qty = ?,
            concession_price = ?, concession_qty = ?,
            updated_at = datetime('now')
        WHERE id = ?
    `;

    const params = [
        title, description, event_date,
        full_price, full_qty,
        concession_price, concession_qty,
        event_id
    ];

    global.db.run(query, params, function (err) {
        if (err) return next(err);
        res.redirect("/organizer");
    });
});


 //POST /organizer/publish/:id - Publish event

router.post("/publish/:id", (req, res, next) => {
    const query = `
        UPDATE events SET
            published = 1,
            published_at = datetime('now'),
            updated_at = datetime('now')
        WHERE id = ?
    `;
    global.db.run(query, [req.params.id], function (err) {
        if (err) return next(err);
        res.redirect("/organizer");
    });
});


// POST /organizer/delete/:id - Delete event

router.post("/delete/:id", (req, res, next) => {
    const query = "DELETE FROM events WHERE id = ?";
    global.db.run(query, [req.params.id], function (err) {
        if (err) return next(err);
        res.redirect("/organizer");
    });
});


 // GET /organizer/settings - Load site settings form
 
router.get("/settings", (req, res, next) => {
    const query = "SELECT * FROM site_settings LIMIT 1;";
    global.db.get(query, [], function (err, settings) {
        if (err) return next(err);
        if (!settings) settings = { name: "", description: "" };
        res.render("organizer/settings", { settings });
    });
});


 // POST /organizer/settings - Save site settings
 
router.post("/settings", (req, res, next) => {
    const { name, description } = req.body;

    const query = `
        INSERT INTO site_settings (id, name, description)
        VALUES (1, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
            name = excluded.name,
            description = excluded.description
    `;

    global.db.run(query, [name, description], function (err) {
        if (err) return next(err);
        res.redirect("/organizer");
    });
});


// GET /organizer/login - Shows login page

router.get('/login', (req, res) => {
    res.render('login', { error: null });  
});

// POST /organizer/login - redirects from login page

router.post('/login', (req, res) => {
    const { password } = req.body;
    if (password === process.env.ORGANIZER_PASSWORD) {
        req.session.isOrganizer = true; 
        res.redirect('/organizer'); 
    } else {
        res.render('login', { error: 'Incorrect password' });
    }
});

// GET /organizer/logout - loads logout page
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error('Logout error:', err);
            return res.status(500).send("Logout failed.");
        }
        res.redirect('/organizer/login');
    });
});







module.exports = router;
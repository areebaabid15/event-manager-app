const express = require("express");
const router = express.Router();

// GET /attendee - Attendee Home Page
router.get("/", (req, res, next) => {
    const getSettings = "SELECT * FROM site_settings LIMIT 1;";
    const getEvents = "SELECT * FROM events WHERE published = 1 ORDER BY event_date ASC;";

    global.db.get(getSettings, [], function (err, settings) {
        if (err) return next(err);
        if (!settings) settings = { name: "My Site", description: "Browse upcoming events." };

        global.db.all(getEvents, [], function (err, events) {
            if (err) return next(err);
            res.render("attendee/home", { settings, events });
        });
    });
});

// GET /attendee/event/:id - to show event details
router.get("/event/:id", (req, res, next) => {
    const query = "SELECT * FROM events WHERE id = ? AND published = 1";
    global.db.get(query, [req.params.id], function (err, event) {
        if (err) return next(err);
        if (!event) return res.status(404).send("Event not found");

        res.render("attendee/events", { event });
    });
});

// POST /attendee/book - to book tickets
router.post("/book", (req, res, next) => {
    const { event_id, full_tickets, concession_tickets, attendee_name } = req.body;
    const fullQty = parseInt(full_tickets);
    const concessionQty = parseInt(concession_tickets);

    if (!attendee_name || (fullQty + concessionQty <= 0)) {
        return global.db.get("SELECT * FROM events WHERE id = ?", [event_id], (err, event) => {
            if (err || !event) return res.status(404).send("Event not found");
            res.render("attendee/events", {
                event,
                message: "Please enter your name and at least one ticket."
            });
        });
    }

    const selectEvent = "SELECT * FROM events WHERE id = ?";
    global.db.get(selectEvent, [event_id], function (err, event) {
        if (err) return next(err);
        if (!event) return res.status(404).send("Event not found");

        // Check ticket availability
        if (fullQty > event.full_qty || concessionQty > event.concession_qty) {
            return res.render("attendee/events", {
                event,
                message: "Not enough tickets available for your request."
            });
        }

        // Update ticket quantities
        const updateQuery = `
            UPDATE events SET
                full_qty = full_qty - ?,
                concession_qty = concession_qty - ?
            WHERE id = ?
        `;
        global.db.run(updateQuery, [fullQty, concessionQty, event_id], function (err) {
            if (err) return next(err);

            const successMsg = `Thanks ${attendee_name}! You booked ${fullQty} full and ${concessionQty} concession ticket(s). 🎉`;
            res.render("attendee/events", {
                event: {
                    ...event,
                    full_qty: event.full_qty - fullQty,
                    concession_qty: event.concession_qty - concessionQty
                },
                message: successMsg
            });
        });
    });
});


module.exports = router;
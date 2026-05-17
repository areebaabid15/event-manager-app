require('dotenv').config();
const session = require('express-session');



// Set up express, bodyparser and EJS
const express = require('express');
const app = express();

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

console.log("Session secret is:", process.env.SESSION_SECRET);



const port = 3000;
var bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs'); // set the app to use ejs for rendering
app.use(express.static(__dirname + '/public')); // set location of static files



// Set up SQLite
// Items in the global namespace are accessible throught out the node application
const sqlite3 = require('sqlite3').verbose();
global.db = new sqlite3.Database('./database.db',function(err){
    if(err){
        console.error(err);
        process.exit(1); // bail out we can't connect to the DB
    } else {
        console.log("Database connected");
        global.db.run("PRAGMA foreign_keys=ON"); // tell SQLite to pay attention to foreign key constraints
    }
});


app.get('/', (req, res) => {
    res.render('../views/index'); //
});
app.get('/home', (req, res) => {
    res.render('../views/attendee/home'); //
});
app.get('/', (req, res) => {
    res.render('../views/index'); //
});


// Add all the route handlers in usersRoutes to the app under the path /users
const usersRoutes = require('./routes/users');
app.use('/users', usersRoutes);

const attendeeRoutes = require("./routes/attendee");
app.use("/attendee", attendeeRoutes);

const organizerRoutes = require("./routes/organizer");
app.use("/organizer", organizerRoutes); 


// Make the web application listen for HTTP requests
app.listen(port, () => {
    console.log(`Example app listening on port http://localhost${port}`)
})


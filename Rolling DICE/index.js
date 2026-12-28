const express = require("express");
const app = express();
const path = require("path");

const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.redirect("/dice");
});

app.get("/dice", (req, res) => {

    let dicevalue = Math.floor(Math.random() * 10) + 1;

    let message;

    if (dicevalue == 10) {
        message = "🎉 Jackpot! Excellent!";
    }
    else if (dicevalue == 1) {
        message = "😢 Bad Luck! Try Again!";
    }
    else {
        message = "👍 Good Number! Try Again!";
    }

    res.render("dice.ejs", { dicevalue, message });
});

app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
});

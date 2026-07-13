const mongoose = require("mongoose");

function connectToDB() {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("Server is connected to DB");
        })
        .catch(err => {
            console.error("DB Connection Error:", err.message);
            process.exit(1);
        });
}

module.exports = connectToDB;
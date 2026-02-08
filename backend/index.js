let express = require("express");
const errorhandler = require("./middlewares/errorhandler.js");
const cors = require("cors");
const bodyparser = require("body-parser");
const cookieParser = require('cookie-parser')


let app = express();
app.use(cookieParser())

const ConnectDB = require("./config/db.js")
require("dotenv").config();

ConnectDB()

app.use(bodyparser.urlencoded({ extended: true }));
app.use(bodyparser.json());

app.use(cors({
  origin: ["http://127.0.0.1:5500/", "http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176"]
}));

const path = require("path");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

let UserRoute = require("./routes/userRoutes.js");
let movieRoute = require("./routes/movieRoute.js");
let theatresRoute = require("./routes/theatresRoute.js");
let showRoute = require("./routes/showRoute.js");
let adminRoute = require("./routes/adminRoute.js");

app.use("/api/admin", adminRoute)
app.use("/api/user/", UserRoute)
app.use("/api/movie", movieRoute)
app.use("/api/theatres", theatresRoute)
app.use("/api/show", showRoute)

//for serving the folder to the port
app.use(express.static(path.join(__dirname, "../frontend/dist")))

//for the main file
app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"))
})

app.use(errorhandler)

app.listen(4000, (err) => {
  console.log(err || "Server Run Port 4000")
})

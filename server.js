const express = require("express");
const http = require("http");
const path = require("path");
const user = require("./database/user.json");

const app = express();
const PORT = 3001;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/gift", (req, res) => {
  res.render("gift");
});

app.get("/author", (req, res) => {
  res.render("author", { user });
});

app.post("/create-item", (req, res) => {
  res.status(501).send("Bu funksiya hali yozilmagan");
});

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server ishlayapti: http://localhost:${PORT}`);
});

console.log("Web Serverni boshlash");
const express = require("express");
const app = express();
const http = require("http");
// const fs = require("fs");

const user = require("./database/user.json");

// fs.readFile("database/user.json", "utf-8", (err, data) => {
//   if (err) {
//     console.log("ERROR" + err);
//   } else {
//     user = JSON.parse(data);
//   }
// });

// 1 - Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Sessioncode

// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routing code
app.post("/create-item", (req, res) => {
  //TODO: ACODE WITH DB HER
});

// app.get("/author", (req, res) => {
//   res.render("author", { user: user });
// });

app.get("/author", (req, res) => {
  res.render("author", { user });
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(`The server is running succesfully on port: ${PORT}`);
});

const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = 
   "mongodb+srv://alexnewgmail_db_user:Galaxy.9833@cluster0.vkyckkx.mongodb.net/"

mongodb.connect(
    connectionString, 
    {
    useNewUrlParser: true, 
    useUnifiedTopology: true,
}, 
(err, client) => {
    if(err) console.log("ERROR on connection MongoDB");
    else {
        console.log("MongoDB connection succeed");
        module.exports = client;

        const app = require ("./app");
        const server = http.createServer(app);
        let PORT = 3000;
        server.listen(PORT, function () {
         console.log(
        `The server is running successfully on port: ${PORT}, http://localhost:3000`
      );
   });
  }
 }
);








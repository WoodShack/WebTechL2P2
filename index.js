const express = require("express");
const app = express();
const port = 3000
const routes = require("./routes");

app.use("/", routes);
app.use("/std", routes);
app.use("/chk", routes);    

const start = ()=>{ console.log("server is running http://localhost:3000/ ")}
app.listen(port,start);
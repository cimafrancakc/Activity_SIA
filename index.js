// Package Imports
const express = require("express");

// Server Setup
const server = express();
const PORT = 2006;
const HOSTNAME = "0.0.0.0";

server.listen(PORT, HOSTNAME, () => {
  console.log(`Server is Running in ${HOSTNAME}:${PORT}`);
});

// req = request, res = response
server.get("/", (req, res) => {
  return res.json({
    lname: "Cimafranca",
    fname: "KC",
    mname: "M"
  });
});

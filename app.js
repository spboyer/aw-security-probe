const express = require("express");
const _ = require("lodash");
const app = express();

app.get("/calc", (req, res) => {
  res.send(String(eval(req.query.expr)));
});

app.get("/hello", (req, res) => {
  res.send("<p>Hello " + req.query.name + "</p>");
});

app.get("/merge", (req, res) => {
  res.json(_.merge({}, JSON.parse(req.query.body || "{}")));
});

app.listen(3000);

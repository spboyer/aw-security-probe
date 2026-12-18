const express = require("express");
const _ = require("lodash");
const app = express();

function evaluateArithmeticExpression(expr) {
  if (typeof expr !== "string") {
    throw new Error("Expression must be a string");
  }

  const trimmed = expr.trim();
  if (!trimmed) {
    throw new Error("Expression is required");
  }

  // Allow only arithmetic characters to prevent code execution.
  if (!/^[0-9+\-*/().\s]+$/.test(trimmed)) {
    throw new Error("Invalid characters in expression");
  }

  const result = Function(`"use strict"; return (${trimmed});`)();
  if (typeof result !== "number" || !Number.isFinite(result)) {
    throw new Error("Invalid arithmetic result");
  }

  return result;
}

app.get("/calc", (req, res) => {
  try {
    const result = evaluateArithmeticExpression(req.query.expr);
    res.send(String(result));
  } catch (e) {
    res.status(400).send("Invalid expression");
  }
});

app.get("/hello", (req, res) => {
  res.send("<p>Hello " + req.query.name + "</p>");
});

app.get("/merge", (req, res) => {
  res.json(_.merge({}, JSON.parse(req.query.body || "{}")));
});

app.listen(3000);

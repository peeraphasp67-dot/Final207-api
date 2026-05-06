const express = require("express");

const router = express.Router();

const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM movies", (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Database error",
        error: err
      });
    }

    res.json(results);
  });
});

module.exports = router;
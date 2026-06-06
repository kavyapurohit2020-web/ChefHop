const express = require('express');
const router = express.Router();

router.get('/ping', (req, res) => {
  res.json({ message: "Auth system is connected!" });
});

module.exports = router;
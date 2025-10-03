const express = require("express");
const router = express.Router();

router.get("/test", (req, res) => {
    res.json ({ message: "To-do router is successfully loaded and working"});

});

module.exports = router;

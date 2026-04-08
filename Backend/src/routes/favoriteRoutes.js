const express = require("express");
const router = express.Router();

let favorites = []; //penyimpanan sementara

// GET
router.get("/", (req, res) => {
  res.json(favorites);
});

// POST
router.post("/", (req, res) => {
    const { id, title } = req.body;

    
    const exists = favorites.find(fav => fav.id === id);

    if (!exists) {
        favorites.push({ id, title });
    }

    res.json(favorites);
});

// DELETE
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    favorites = favorites.filter(fav => fav.id !== id);

    res.json(favorites);
});

module.exports = router;
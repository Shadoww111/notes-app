const express = require("express");
const { Tag } = require("../models/Tag");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

router.get("/", async (req, res) => {
  try {
    const tags = await Tag.findAll({ where: { userId: req.user.id }, order: [["name", "ASC"]] });
    res.json(tags);
  } catch (e) {
    res.status(500).json({ msg: "server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const tag = await Tag.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!tag) return res.status(404).json({ msg: "not found" });
    await tag.destroy();
    res.json({ msg: "deleted" });
  } catch (e) {
    res.status(500).json({ msg: "server error" });
  }
});

module.exports = router;

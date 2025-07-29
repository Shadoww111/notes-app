const express = require("express");
const { body, validationResult } = require("express-validator");
const { Op } = require("sequelize");
const Note = require("../models/Note");
const { Tag } = require("../models/Tag");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

// list notes
router.get("/", async (req, res) => {
  try {
    const { search, tag, archived } = req.query;
    const where = { userId: req.user.id };

    if (archived === "true") where.archived = true;
    else where.archived = false;

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { content: { [Op.like]: `%${search}%` } },
      ];
    }

    const include = [{ model: Tag, through: { attributes: [] } }];
    const notes = await Note.findAll({
      where, include,
      order: [["pinned", "DESC"], ["updatedAt", "DESC"]],
    });

    res.json(notes);
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: "server error" });
  }
});

// create
router.post("/", [
  body("title").trim().isLength({ min: 1, max: 200 }),
], async (req, res) => {
  try {
    const errs = validationResult(req);
    if (!errs.isEmpty()) return res.status(400).json({ errors: errs.array() });

    const { title, content, color, tags } = req.body;
    const note = await Note.create({ title, content, color, userId: req.user.id });

    if (tags && tags.length > 0) {
      const tagInstances = await Promise.all(
        tags.map((name) => Tag.findOrCreate({ where: { name: name.toLowerCase(), userId: req.user.id } }))
      );
      await note.setTags(tagInstances.map(([t]) => t));
    }

    const full = await Note.findByPk(note.id, { include: [{ model: Tag, through: { attributes: [] } }] });
    res.status(201).json(full);
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: "server error" });
  }
});

// update
router.put("/:id", async (req, res) => {
  try {
    const note = await Note.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!note) return res.status(404).json({ msg: "not found" });

    const { title, content, color, pinned, archived, tags } = req.body;
    await note.update({
      title: title !== undefined ? title : note.title,
      content: content !== undefined ? content : note.content,
      color: color !== undefined ? color : note.color,
      pinned: pinned !== undefined ? pinned : note.pinned,
      archived: archived !== undefined ? archived : note.archived,
    });

    if (tags !== undefined) {
      const tagInstances = await Promise.all(
        tags.map((name) => Tag.findOrCreate({ where: { name: name.toLowerCase(), userId: req.user.id } }))
      );
      await note.setTags(tagInstances.map(([t]) => t));
    }

    const full = await Note.findByPk(note.id, { include: [{ model: Tag, through: { attributes: [] } }] });
    res.json(full);
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: "server error" });
  }
});

// delete
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!note) return res.status(404).json({ msg: "not found" });
    await note.destroy();
    res.json({ msg: "deleted" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: "server error" });
  }
});

module.exports = router;

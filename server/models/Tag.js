const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const User = require("./User");
const Note = require("./Note");

const Tag = sequelize.define("Tag", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(30), allowNull: false },
  userId: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: "tags" });

const NoteTag = sequelize.define("NoteTag", {}, { tableName: "note_tags", timestamps: false });

Note.belongsToMany(Tag, { through: NoteTag });
Tag.belongsToMany(Note, { through: NoteTag });
User.hasMany(Tag, { foreignKey: "userId", onDelete: "CASCADE" });

module.exports = { Tag, NoteTag };

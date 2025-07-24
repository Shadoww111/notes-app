const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const User = require("./User");

const Note = sequelize.define("Note", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  content: { type: DataTypes.TEXT("long"), allowNull: true, defaultValue: "" },
  color: { type: DataTypes.STRING(7), defaultValue: "#ffffff" },
  pinned: { type: DataTypes.BOOLEAN, defaultValue: false },
  archived: { type: DataTypes.BOOLEAN, defaultValue: false },
  userId: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: "notes" });

User.hasMany(Note, { foreignKey: "userId", onDelete: "CASCADE" });
Note.belongsTo(User, { foreignKey: "userId" });

module.exports = Note;

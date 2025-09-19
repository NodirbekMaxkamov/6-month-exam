import { Model, DataTypes } from "sequelize";
import { sequelize } from "../lib/db.connection.js";
import { User } from "./User.model.js";
import { Group } from "./group.model.js";

export class GroupStudent extends Model {
  public id!: number;
  public userId!: number;
  public groupId!: number;
}

GroupStudent.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    groupId: { type: DataTypes.INTEGER, allowNull: false },
  },
  { sequelize, tableName: "group_students", timestamps: false }
);


User.hasMany(GroupStudent, { foreignKey: "userId" });
GroupStudent.belongsTo(User, { foreignKey: "userId" });

Group.hasMany(GroupStudent, { foreignKey: "groupId" });
GroupStudent.belongsTo(Group, { foreignKey: "groupId" });

import {
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  DataTypes,
} from 'sequelize';
import { sequelize } from '../config/database';

export class Inscription extends Model<
  InferAttributes<Inscription>,
  InferCreationAttributes<Inscription>
> {
  declare id: CreationOptional<number>;
  declare dateInscription: Date;
  declare note: CreationOptional<number>;
  declare etudiantId: number;
  declare coursId: number;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Inscription.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    dateInscription: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    note: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      validate: {
        min: 0,
        max: 20,
      },
    },
    etudiantId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'etudiants', key: 'id' },
      onDelete: 'CASCADE',
    },
    coursId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'cours', key: 'id' },
      onDelete: 'CASCADE',
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'inscriptions',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['etudiantId', 'coursId'],
      },
    ],
  }
);

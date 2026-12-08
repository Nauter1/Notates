import { DataTypes, Model } from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";

export class News extends Model<InferAttributes<News>,InferCreationAttributes<News>> {
    //musthave 
    declare NewsTitle: string;
    declare NewsDescription: string;
    declare UploadDate: Date;
    declare ContentLink: string;

    //canhave
    declare id: CreationOptional<string>

    //dbhave
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}
export default function initNewsModel(
    sequelize: Sequelize
) {
    News.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            NewsTitle: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            NewsDescription: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            UploadDate: {
                type: DataTypes.DATE,
                allowNull: false,
            },
            ContentLink: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE,
        },
        {
            sequelize,
            modelName: "News"
        }
    )
    return News;
}


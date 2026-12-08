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
    sequelize: Sequelize,
    dataTypes: typeof DataTypes
) {
    News.init(
        {
            id: {
                type: dataTypes.UUIDV4
            },
            NewsTitle: {
                type: dataTypes.STRING
            },
            NewsDescription: {
                type: dataTypes.STRING
            },
            UploadDate: {
                type: dataTypes.DATE
            },
            ContentLink: {
                type: dataTypes.STRING,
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


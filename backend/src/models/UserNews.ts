import type { UUID } from "node:crypto";
import { DataTypes, Model, UUIDV4 } from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";
import type { Json } from "sequelize/lib/utils";

export class UserNews extends Model<InferAttributes<UserNews>,
InferCreationAttributes<UserNews>> {
    //musthave
    declare NewsId: string
    declare UserId: string

    //canhave
    declare id: CreationOptional<string | null>
    
    //dbhave
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

export default function initUserNewsModel(
    sequelize: Sequelize
) {
    UserNews.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },
            //võõrvõtmed
            NewsId: {
                type: DataTypes.UUID,
                allowNull: false
            },
            UserId: {
                type: DataTypes.UUID,
                allowNull: false
            },
            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE,
        },
        {
            sequelize,
            modelName: "UserNews"
        }
    )
    return UserNews
}
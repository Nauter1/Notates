import type { Request, Response } from "express";
import {
    Op,
    UniqueConstraintError,
    ForeignKeyConstraintError
} from "sequelize";
import { validate as isUuid, v7 as uuidv7 } from "uuid";
import { db } from "../db.ts";

const UserNewsController = {
    async create(req: Request, res: Response) {
        const userId = req.params.userId;
        const newsId = req.body?.NewsId;

        if (
            typeof userId !== "string" ||
            typeof newsId !== "string" ||
            !isUuid(userId) ||
            !isUuid(newsId)
        ) {
            return res.status(400).json({
                error: "UserId and NewsId must be valid UUIDs"
            });
        }

        try {
            const user = await db.users.findByPk(userId);

            if (!user) {
                return res.status(404).json({
                    error: "User not found"
                });
            }

            const news = await db.news.findByPk(newsId);

            if (!news) {
                return res.status(404).json({
                    error: "News post not found"
                });
            }

            const assignment = await db.userNews.create({
                id: uuidv7(),
                UserId: userId,
                NewsId: newsId
            });

            return res.status(201).json(assignment);
        } catch (err) {
            if (err instanceof ForeignKeyConstraintError) {
                return res.status(404).json({
                    error: "User or news post no longer exists"
                });
            }

            console.error("Error assigning news to user: ", err);

            return res.status(500).json({
                error: "Failed to assign news to user"
            });
        }
    },
    async getByUserId(req: Request, res: Response) {
        const userId = req.params.userId;

        if (typeof userId !== "string" || !isUuid(userId)) {
            return res.status(400).json({
                error: "userId must be a valid UUID"
            });
        }

        try {
            const user = await db.users.findByPk(userId);

            if (!user) {
                return res.status(404).json({
                    error: "User not found"
                });
            }

            const assignments = await db.userNews.findAll({
                where: { UserId: userId }
            });

            if (assignments.length === 0) {
                return res.status(404).json({
                    error: `No news posts found for user ID: ${userId}`
                });
            }
            const newsIds = assignments.map(a => String(a.NewsId));
            const news = await db.news.findAll({
                where: { id: { [Op.in]: newsIds } }
            });

            return res.status(200).json(news);
        } catch (err) {
            console.error("Error retrieving news by user: ", err);

            return res.status(500).json({
                error: "Failed to retrieve news posts for this user"
            });
        }
    }
};

export default UserNewsController;

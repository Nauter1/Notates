import * as express from "express";
import { db } from "../db.ts"
import Utilities from "./Utilities.ts";
import { v7 as uuidv7 } from "uuid";
import { News } from "../models/News.ts"
import { error } from "node:console";
import { User } from "../models/User.ts"

const NewsController = {
    async create(req: express.Request, res: express.Response) {
        if (!req.body.NewsTitle || !req.body.NewsDescription) {
            return res.status(400).send({
                error: "Missing parameters, please review data."
            });
        }

        const result = await db.news.create({
            id: uuidv7(),
            NewsTitle: req.body.NewsTitle,
            NewsDescription: req.body.NewsDescription,
            UploadDate: req.body.UploadDate,
            ContentLink: req.body.ContentLink
        });
        return res.status(201).json(result);
    },
    async getByID(req: express.Request, res: express.Response) {
        const newsID = req.params.id;

        if (typeof newsID !== "string" || !newsID) {
            return res.status(400).json({
                error: "Invalid or missing newsID"
            });
        }

        try {
            const news = await News.findByPk(newsID);

            if (!news) {
                return res.status(404).json({
                    error: `News not found with ID: ${newsID}`
                });
            }

            return res.status(200).json(news);
        } catch (err) {
            console.error("Error retrieving news: ", err);

            return res.status(500).json({
                error: "Failed to retrieve news post!"
            });
        }
    },
    async modifyById(req: express.Request, res: express.Response){
        const newsID = req.params.id;
        if (typeof newsID !== "string" || !newsID) {
            return res.status(400).json({
                error: "Invalid or missing newsID"
            });
        }
        if (!req.body.NewsTitle || !req.body.NewsDescription) {
            return res.status(400).json({
                error: "Missing parameters, please review supplied News data"
            });
        }

        try {
            const news = await db.news.findByPk(newsID);

            if (!news) {
                return res.status(404).json({
                    error: `News not found with id ${newsID}`
                });
            }

            await news.update({
                NewsTitle: req.body.NewsTitle,
                NewsDescription: req.body.NewsDescription
            });

            return res.status(200).json(news);
        } catch (err) {
            console.error("Error updating news post:", err);

            return res.status(500).json({
                error: "Failed to update news post."
            })
        }
    },
    async deleteById(req: express.Request, res: express.Response) {
        const newsID = req.params.id as string;
    
        if (!newsID) {
            return res.status(400).send({
                error: "No badge id supplied"
            });
        }
    
        const newsToBeDeleted = await db.news.findByPk(newsID);
    
        if (!newsToBeDeleted) {
            return res.status(404).send({
                error: `News post with this id does not exist: ${newsID}`
            });
        }
    
        await newsToBeDeleted.destroy();
    
        return res.status(204).send();
    },
    async getAll(req: express.Request, res: express.Response) {
        try {
            const news = await db.news.findAll({
                attributes: ["id", "Title"]
            });
            return res.status(200).json(news);
        } catch (err) {
            console.error("Error retrieving news:", err);
            return res.status(500).json({
                error: "Failed to retrieve news"
            });
        }
    },
    async getByUserId(req: express.Request, res: express.Response) {
        const userID = req.params.userId;
        if (typeof userID !== "string" || !userID) {
            return res.status(400).json({
                error: "Invalid or missing userID"
            });
        }

        try {
            const news = await db.news.findAll({
                where: { UserID: userID }
            });
            if (!news || news.length === 0) {
                return res.status(404).json({
                    errpr: `no news posts found for le user id: ${userID}`
                });
            }

            return res.status(200).json(news);
        } catch (err) {
            console.error("Error retrieving news by user: ", err);
            return res.status(500).json({
                error: "Failed to retrieve news posts for this user"
            });
        }
    }
};

export default NewsController

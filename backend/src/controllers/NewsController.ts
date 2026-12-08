import * as express from "express";
import { db } from "../db.ts"
import Utilities from "./Utilities.ts";
import { v7 as uuidv7 } from "uuid";
import { News } from "../models/News.ts"
import { error } from "node:console";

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
    }
};

export default NewsController

// GIVEN
// News post has ID
// WHEN
// I search by ID (FindByID / getNews whatever name)
// THEN
// Return me post of corresponding ID
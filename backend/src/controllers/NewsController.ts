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
    }
}
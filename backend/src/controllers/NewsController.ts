import * as express from "express";
import { db } from "../db.ts"
import Utilities from "./Utilities.ts";
import { v7 as uuidv7 } from "uuid";
import { News } from "../models/News.ts"

const NewsController = {
    async create(req: express.Request, res: express.Response) {
        if (!req.body.NewsTitle || !req.body.NewsDescription) {
            return res.status(400).send({
                error: "Missing parameters, please review data."
            });
        }
    }
}
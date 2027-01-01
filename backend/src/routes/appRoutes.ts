import type express from "express"
import ReactionsController from "../controllers/ReactionsController.ts";
import PostsController from "../controllers/PostsController.ts";
import { Badges } from "../models/Badges.ts";
import BadgesController from "../controllers/BadgesController.ts";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts";
import UserBadgesController from "../controllers/UserBadgesController.ts";
import UserController from "../controllers/UserController.ts";
import userPostsController from "../controllers/UserPostsController.ts";
import NewsController from "../controllers/NewsController.ts";
import authRoutes from "./authRoutes.ts"
import jwtAuth from "../controllers/middleware/jwlAuth.ts";
import UserNewsController from "../controllers/UserNewsController.ts"
import avatarUpload from "../controllers/middleware/avatarUpload.ts"

export default (app: express.Express): void => {
    //reaktsioonid
    app.route("/reactions")
        .get(ReactionsController.getAll)

    app.route("/reactions/comment")
        .post(checkRequestBody, ReactionsController.createComment)

    app.route("/reactions/reaction")
        .post(checkRequestBody, ReactionsController.createReaction)

    app.route("/reactions/:id")
        .delete(ReactionsController.deleteById)
        .get(ReactionsController.getById)
        
    // TODO: add these once the handlers exist in ReactionsController
    // app.route("/reactions/:id")
    //     .get(ReactionsController.getByID)
    //     .delete(ReactionsController.deleteByID)
    //     .put(ReactionsController.modifyByID)

    //badgeid - TODO

    //postitused - TODO

    app.route("/posts")
        .post(checkRequestBody, PostsController.create)         // C reate
        .get(PostsController.getAll)          // R ead

    app.route("/posts/:id")
        .delete(PostsController.deleteById)   // D elete
        .get(PostsController.getByID)
        .put(checkRequestBody, PostsController.modifyById)      // U pdate

    app.route("/users")
        .post(checkRequestBody, UserController.create)         // C reate
        .get(jwtAuth,UserController.getAll)          // R ead

    app.route("/users/:id")
        .delete(jwtAuth,UserController.deleteById)   // D elete
        .get(jwtAuth,UserController.getById)
        .put(jwtAuth,checkRequestBody, UserController.modifyById)      // U pdate

    app.route("/users/:id/bio")
        .put(jwtAuth, checkRequestBody, UserController.updateBio)

    app.route("/users/:id/avatar")
        .put(jwtAuth, avatarUpload.single("avatar"), UserController.updateAvatar)

    


    app.route("/badges")
        .post(checkRequestBody, BadgesController.create)
        .get(BadgesController.getAll)

    app.route("/badges/:id")
        .delete(BadgesController.deleteById)
        .get(BadgesController.getBadge)
        .put(checkRequestBody, BadgesController.modifyById)


    app.route("/users/:userId/badges")
        .get(jwtAuth, UserBadgesController.getByUserId)
        .post(checkRequestBody, UserBadgesController.create);
    app.route("/users/:userId/badges/:badgeId")
        .delete(UserBadgesController.deleteByUserAndBadge);
    
    app.route("/news")
        .post(checkRequestBody, NewsController.create)
        .get(checkRequestBody, NewsController.getAll)

    app.route("/users/:userId/news")
        .post(checkRequestBody, UserNewsController.create ) //bro do i really need usernewscontroller?
        .get(UserNewsController.getByUserId);
        
    // userPosts

    //app.route("/userposts").get(userPostsController.getAll).post(userPostsController.create)


    // Users

    app.route("/users")
    .get(UserController.getAll)
    .post(checkRequestBody, UserController.create)
    app.route("/users/:id")
    .get(UserController.getById)
    .put(checkRequestBody, UserController.modifyById)
    .delete(UserController.deleteById)
    app.use("/authentication", (req, res, next) => {
        // #swagger.tags = ['Authentication']
        next();
    }, authRoutes);
}
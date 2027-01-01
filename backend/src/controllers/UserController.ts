import * as express from "express";
import { db } from "../db.ts";
import Utilities from "./Utilities.ts";
import { v7 as uuidv7 } from "uuid";
import { User } from "../models/User.ts"

const UsersController = {
    async create(req: express.Request, res: express.Response) {
        if (!req.body.UserName || 
        !req.body.EmailAddress ||
        !req.body.Password ||
        !req.body.PasswordConfirmation) {
            return res.status(400)
            .send({error:"Missing parameters, please check your info."})
        }
        if (req.body.Password != req.body.PasswordConfirmation) 
            {
            return res.status(406)
            .send({error:"Passwords do not match, please check your info."})            
        }

        const passwordHash = await Utilities.gimmePassword(req.body.Password)

        const result = await db.users.create({
            id: uuidv7(),
            UserName: req.body.UserName,
            AvatarName: req.body.AvatarName,
            EmailAddress: req.body.EmailAddress,
            AccountType: "unverified",
            PasswordHash: passwordHash
        });
        const joinBadgeTitle = "You joined Notates!"

        const [joinBadge] = await db.badges.findOrCreate({
            where: { Title: joinBadgeTitle},
            defaults: {
                id: uuidv7(),
                Title: joinBadgeTitle,
                Description: "Awarded to everyone who joins Notates.",
                DateObtained: new Date(),
                JoinDate: new Date(),
                isAdmin: false,
                isPlusMember: false,
                isVerifiedArtist: false,
                postCount: 0,
                reactionCount: 0
            }
        });
        await db.userBadges.create({
            UserId: result.id,
            BadgeId: joinBadge.id
        })
        return res.location(`${Utilities.getBaseURL(req)}/users/${result.id}`).send({"OK":"OK"}).status(201);

    },
    async getAll(req: express.Request, res: express.Response) {
        console.log("getall!!!!")
        if (!res.locals.userId){
            console.log("RES LOCALS FAILED !!")
            return res.status(403).send({error: "Access denied"})
        }
        console.log("getting handler")
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            return res.status(403).send({error:"Access denied"})
        } 
        let users;
        console.log("is handler admin")
        if(handler?.AccountType === "admin") {
            console.log("handler is admin")
            users = await db.users.findAll();
        } else {
            console.log("handler no admin")
            users = [handler]
        }
        console.log("returning")
        return res.status(200).send(users.map(
            ({id, UserName, AccountType, EmailAddress }) => {return {id, UserName, AccountType, EmailAddress}}
        ))
    },
    async getById(req: express.Request, res: express.Response) {
        const user = await UsersController.getUser(req, res)
        if (!user) {
            return
        }
        return res.status(200).send(user)
    },
    async modifyById(req: express.Request, res: express.Response) {
        const requiredFields = ['UserName', 'EmailAddress', 'Password', 'PasswordConfirmation'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error: "Missing parameters, please review data",
                missing: missingFields
            });
        }
        if (req.params.id !== res.locals.userId) {
            return res.status(403).send({error:"Access denied"})
        }

        if (!req.params.id) {
            return res.status(400).send({"error":"No id supplied"})
        }
        //console.log("++++++ id is"+req.params.id)
        const userToBeModified = await UsersController.getUser(req, res) as User
        //console.log("++++++ user is"+userToBeModified)
        if (!req.body) {
            return res.status(400).send({"error":"No body was supplied, nothing was changed"})
        }

        //console.log("++++++ body: "+req.body)
        
        const modifiedUser = {
            UserName: req.body.UserName,
            PasswordHash: req.body.PasswordHash,
            EmailAddress: req.body.EmailAddress,
            SignupDate: req.body.SignupDate,
            AccountType: req.body.AccountType,
            UserCollectionID: req.body.UserCollectionID,
            ReviewListID: req.body.ReviewListID,
            ProfileID: req.body.ProfileID,
            CredentialID: req.body.CredentialID,
            createdAt: req.body.createdAt,
        }

        //TODO: add if ladder for checking new data in comparison with existing one.
        //not doing the todo rn, jv2910'26
        
        if (req.body.Password) {
            //kontrolli olemasoleva paswordi hashide samasust
            if (req.body.Password != req.body.PasswordConfirmation) 
            {
            return res.status(406)
            .send({error:"Passwords do not match, please check your info."})            
            } else {
                const passwordHash = await Utilities.gimmePassword(req.body.Password)
                modifiedUser.PasswordHash = passwordHash
            }
            //kui ok, siis proceed
            //hashi uus password
        }        
        userToBeModified.updatedAt = new Date()

        //console.log("++++++ modifieduser is: "+userToBeModified)
        await db.users.update(modifiedUser, {
            where: {
                id: req.params.id
            }
        })
        return res.location(`${Utilities.getBaseURL(req)}/users/${userToBeModified}`).status(201).send(modifiedUser)
    },
    async updateBio(req: express.Request, res: express.Response) {
        if (typeof req.body.Bio !== "string") {
            return res.status(400).send({ error: "Bio must be a string" });
        }
        const userId = req.params.id
        if (typeof userId !== "string") {
            return res.status(400).send({ error: "No user id supplied" });
        }
        if (userId !== res.locals.userId) {
            return res.status(403).send({ error: "Access denied" });
        }
        const user = await db.users.findByPk(userId);
        if (!user) {
            return res.status(404).send({ error: "User not found" });
        }
        await db.users.update({ Bio: req.body.Bio }, { where: { id: userId } });
        return res.status(200).send({ id: userId, Bio: req.body.Bio });
    },
    async updateAvatar(req: express.Request, res: express.Response) {
        const userId = req.params.id
        if (typeof userId !== "string") {
            return res.status(400).send({ error: "No user id supplied" });
        }
        if (userId !== res.locals.userId) {
            return res.status(403).send({ error: "Access denied" });
        }
        if (!req.file) {
            return res.status(400).send({ error: "No image file recieved" });
        }
        const avatarURL = `/uploads/${req.file.filename}`
        await db.users.update({ AvatarURL: avatarURL }, { where: {id: userId } });
        return res.status(200).send({ id: userId, AvatarURL: avatarURL});
    },
    async deleteById(req: express.Request, res: express.Response) {
        const userToBeDeleted = await UsersController.getUser(req, res)
        if (!userToBeDeleted) {
            return            
        }
        await userToBeDeleted.destroy();
        return res.status(204).send({error :"No Content"})
    },
    async getUser(req: express.Request, res: express.Response) {
        let userID: string = req.params.id as string
        //console.log(userID)
        const user = await db.users.findByPk(userID);
        if(!user) {
            res.status(404).send(
                {
                    error: `user with this id does not exist: ${userID}`
                }
            )
            return null;
        }
        return user;
    }
}
export default UsersController
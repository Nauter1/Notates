import { describe, expect, vi, test, beforeEach } from "vitest";

import type { Request, Response } from "express";

const mocks = vi.hoisted(() => ({
    findAll: vi.fn(),
    findByPk: vi.fn(),
    create: vi.fn(),
}));

vi.mock("../../models/Reaction.ts", () => ({
    Reaction: {
        findAll: mocks.findAll,
        findByPk: mocks.findByPk,
        create: mocks.create,
    }
}));

import ReactionsController from "../../controllers/ReactionsController.ts";
import _ReactionsController from "../../controllers/ReactionsController.ts"
import type { Reaction } from "../../models/Reaction.ts";

const makeRes = () => {
    const res = {
        status: vi.fn().mockReturnThis(),
        send: vi.fn().mockReturnThis(),
        json: vi.fn().mockReturnThis(),
    } as unknown as Response;
    return res;
};

describe("ReactionsController", () => {

    beforeEach(() => {
        vi.clearAllMocks();
        vi.spyOn(console, "error").mockImplementation(() => {});
    });
    
    test("Return_All_Reactions_With200Status", async () => {
        //seame ülesse
        mocks.findAll.mockResolvedValue(
            [
                {ReactionID:"08dc7ede-ebff-4719-89c8-d314becd8bf8",Content:"nice song",IsComment:true},
                {ReactionID:"d2196cf4-8b07-46b8-9290-7cf8feeadeab",Content:"bad song",IsComment:true},
                {ReactionID:"ba00cb1c-a888-408b-98ce-449c668aef34",Content:"🔥",IsComment:false}
            ]
        )
        const req = {} as Request;
        const res ={
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis()
        } as unknown as Response;

        await _ReactionsController.getAll(req, res);

        expect(mocks.findAll).toHaveBeenCalledOnce();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.send).toHaveBeenCalledWith(
            [
                {ReactionID:"08dc7ede-ebff-4719-89c8-d314becd8bf8",Content:"nice song",IsComment:true},
                {ReactionID:"d2196cf4-8b07-46b8-9290-7cf8feeadeab",Content:"bad song",IsComment:true},
                {ReactionID:"ba00cb1c-a888-408b-98ce-449c668aef34",Content:"🔥",IsComment:false}
            ]
        );
    });

    test("Return_OneReactionById_With200Status", async() => {
        const reaction =
        {
            ReactionID: "08dc7ede-ebff-4719-89c8-d314becd8bf8",
            Content: "nice song",
            IsComment: true,
        }
        const req = {
            params:{
                id: reaction.ReactionID
            }
        } as unknown as Request;

        const res = {
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis()
        } as unknown as Response;
        mocks.findByPk.mockResolvedValue(reaction);

        await _ReactionsController.getById(req, res);

        console.log(res.statusCode)
        expect(mocks.findByPk).toHaveBeenCalledExactlyOnceWith(reaction.ReactionID);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(reaction);
    })

    test("Return_CreatedGame_With201Status",async () => {
        const id = "08dc7ede-ebff-4719-89c8-d314becd8bf8";
        mocks.create.mockResolvedValue({ ReactionID: id });
        const req = {
            protocol:"http",
            get: vi.fn(()=>"localhost:8080"),
            body:{
                Content: "nice song",
                IsComment: true,
            }
        } as unknown as Request;
        const res={
            location: vi.fn().mockReturnThis(),
            sendStatus: vi.fn().mockReturnThis()
        } as unknown as Response

        await _ReactionsController.createComment(req, res);

        expect(mocks.create).toHaveBeenCalledOnce()
        expect(res.location).toHaveBeenCalledWith(`http://localhost:8080/reactions/comment/${id}`);
        expect(res.sendStatus).toHaveBeenCalledWith(201);
    })
    
    test("Return_NoContentOnDelete_With204Status",async () =>{
        const thisid = "08dc7ede-ebff-4719-89c8-d314becd8bf8";
        const reaction={
            ReactionID: thisid,
            destroy: vi.fn().mockResolvedValue(undefined)
        }
        mocks.findByPk.mockResolvedValue(reaction);
        const req={
            params:{
                id: thisid
            }
        } as unknown as Request;
        const res={
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis()
        } as unknown as Response;

        await _ReactionsController.deleteById(req,res);

        expect(mocks.findByPk).toHaveBeenCalledWith(thisid);
        expect(reaction.destroy).toHaveBeenCalledOnce();
        expect(res.status).toHaveBeenCalledWith(204);
    })

    //UNIQUE TESTS BEGIN
//Järgmine test kontrollib, kas controller tagastab 400 juhul kui content on puudu
    test("Return_400StatusOnCreate_WhenContentIsMissing", async () => {
                const id = "08dc7ede-ebff-4719-89c8-d314becd8bf8";
        mocks.create.mockResolvedValue({ ReactionID: id });
        const req = {
            protocol:"http",
            get: vi.fn(()=>"localhost:8080"),
            body:{
                IsComment: true,
            }
        } as unknown as Request;
        const res={
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis(), 
            location: vi.fn().mockReturnThis(),
            sendStatus: vi.fn().mockReturnThis()
        } as unknown as Response

        await _ReactionsController.createComment(req, res);

        expect(mocks.create).not.toHaveBeenCalled()
        expect(res.status).toHaveBeenCalledWith(400);
    })
    //Järgnev test kontrollib, kas controller tagastab 400 juhul, kui üritatakse saada reaktsiooni id järgi, andmata kaasa id
        test("Return_400StatusOnGetById_WhenIdIsMissing", async() => {
        const reaction =
        {
            ReactionID: "08dc7ede-ebff-4719-89c8-d314becd8bf8",
            Content: "nice song",
            IsComment: true,
        }
        const req = {
            params:{
            id: ""
            }
        } as unknown as Request;

        const res = {
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis()
        } as unknown as Response;
        mocks.findByPk.mockResolvedValue(reaction);

        await _ReactionsController.getById(req, res);

        console.log(res.statusCode)
        expect(res.status).toHaveBeenCalledWith(400);
    })
//Järgmnev test kontrollb kas controller tagastab juhul, kui üritatakse kustutada reaktsiooni, andmata kaasa id
    test("Return_400StatusOnDeleteById_WhenIdIsMissing", async() => {
        const thisid = "08dc7ede-ebff-4719-89c8-d314becd8bf8";
        const reaction={
            ReactionID: thisid,
            destroy: vi.fn().mockResolvedValue(undefined)
        }
        mocks.findByPk.mockResolvedValue(reaction);
        const req={
            params:{
                id:""
            }
        } as unknown as Request;
        const res={
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis()
        } as unknown as Response;

        await _ReactionsController.deleteById(req,res);

        expect(res.status).toHaveBeenCalledWith(400);
    })
    //UNIKAALSED TESTID END
});
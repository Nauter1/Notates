import { describe, expect, vi, test, beforeEach } from "vitest";

import type { Request, Response } from "express";

const mocks = vi.hoisted(() => ({
    findAll: vi.fn(),
    findByPk: vi.fn(),
    create: vi.fn(),
}));

vi.mock("../../db.ts", () => ({
    db: {
        reactions: {
            findAll: mocks.findAll,
            findByPk: mocks.findByPk,
            create: mocks.create,
        }
    }
}));

import ReactionsController from "../../controllers/ReactionsController.ts";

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
    

});
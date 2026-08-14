import { errorResponse, successResponse } from "../util/responses.js";
import jwt from 'jsonwebtoken';
import env from "dotenv";
env.config();


export const authMiddleware = async (req, res, next) => {
    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return errorResponse(res, "Token not Found");
        }

        const token = authHeader.split(" ")[1];

        const decode = await jwt.verify(token, process.env.SECRETE_KEY);

        req.user = decode;

        next();
    }
    catch (error) {
        console.log(error)
        return errorResponse(res, "Invalid token", error)

    }

}

export const userAuthorize = (...userType) => {

    return (req, res, next) => {

        if (!userType.includes(req.user.userType)) {
            return errorResponse(res, "Access Denied!");
        }
        next();
    };
};
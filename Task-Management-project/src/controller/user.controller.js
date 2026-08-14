import userModel from "../model/user.model.js";
import { generateUniqueId } from "../util/index.js";
import { errorResponse, successResponse } from "../util/responses.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import env from "dotenv";
env.config();

export const createUser = async (req, res) => {

    try {
        const { userName, email, mobile, password, userType, gender } = req.body;

        if (!userName || !email || !mobile || !password || !userType || !gender) {
            return errorResponse(res, "All fileds are required");
        }

        const isEmailFound = await userModel.findOne({ isDeleted: false, email });
        if (isEmailFound) {
            return errorResponse(res, "Email Allready Present")
        }

        const isMobileFound = await userModel.findOne({ isDeleted: false, mobile })
        if (isMobileFound) {
            return errorResponse(res, "Email Allready Present")
        }

        const userId = await generateUniqueId("user");

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const user = await userModel.create({
            userId,
            userName,
            email,
            mobile,
            password: hashPassword,
            userType,
            gender
        });

        if (!user) {
            return errorResponse(res, "user not created");
        }

        return successResponse(res, "User created successfully", user);
    }
    catch (error) {
        console.log(error);
        return errorResponse(res, "Error occured in createUser Api");
    }

}

export const getUser = async (req, res) => {

    try {
        const { userId } = req.body;
        if (!userId) {
            return errorResponse(res, "userId is required");
        }


        const user = await userModel.findOne({ isDeleted: false, userId });

        if (!user) {
            return errorResponse(res, "User not presented");
        }

        return successResponse(res, "User Fetch Successfully", user);


    }
    catch (error) {
        console.log(error);
        return errorResponse(res, "Error in getUser api")
    }

}

export const getAllUser = async (req, res) => {

    try {
        const { page = 1, documentPerPage = 10, sort, searchTitle = "" } = req.body;

        const query = { isDeleted: false };

        if (searchTitle) {
            query.$or = [
                {
                    userName: {
                        $regex: searchTitle,
                        $options: "i"
                    }
                }
            ]
        }

        const sortOption = {};

        if (sort === "asc") {
            sortOption.createdAt = 1;
        } else {
            sortOption.createdAt = -1;
        }

        const skip = (Number(page - 1) * Number(documentPerPage));

        const totalDoc = await userModel.countDocuments(query);

        const user = await userModel.find(query)
            .skip(skip)
            .limit(Number(documentPerPage))
            .sort(sortOption);

        if (!user) {
            return errorResponse(res, "No User Fetch");
        }

        return successResponse(res, "User Fetch Successfully!", {

            user,
            pagination: {
                documentPerPage: documentPerPage,
                totalDocument: totalDoc

            }

        })


    } catch (error) {
        console.log(error);
        return errorResponse(res, "Error in getAllUser api");
    }

}

export const update = async (req, res) => {
    try {
        const { userId, userName, email, mobile, password, userType, gender } = req.body;

        if (!userId) {
            return errorResponse(res, "userId is required");
        }

        const user = await userModel.findOne({ isDeleted: false, userId });
        if (!user) {
            return errorResponse(res, "User not found");
        }

        const users = await userModel.findOneAndUpdate(
            { isDeleted: false, userId },
            {
                userName,
                email,
                mobile,
                password,
                userType,
                gender
            },
            {
                returnDocument: "after"
                // new:true
            }
        );

        if (!users) {
            return errorResponse(res, "User not updated!");
        }

        return successResponse(res, "User updated successfully", user);

    }
    catch (error) {
        console.log(error);
        return errorResponse(res, "Error in getAllUser api");
    }

}

export const deleteUser = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return errorResponse(res, "UserId is required");
        }

        const user = await userModel.findOne({ isDeleted: false, userId });

        if (!user) {
            return errorResponse(res, "user not found");
        }

        const deleteUser = await userModel.findOneAndUpdate(
            { isDeleted: false, userId },
            {
                isDeleted: true
            },
            { returnDocument: "after" }
        );

        if (!deleteUser) {
            return errorResponse(res, "User not deleted!")
        }

        return successResponse(res, "User Deleted Successfully", user);
    }
    catch (error) {
        console.log(error);
        return errorResponse(res, "Error in deleteUser api")
    }
}

export const loginUser = async (req, res) => {

    const { email, password } = req.body;

    if (!email) {
        return errorResponse(res, "Email is Required");
    }

    const user = await userModel.findOne({ isDeleted: false, email });

    if (!user) {
        return errorResponse(res, "User not Found");
    }

    const isMatchPassword = await bcrypt.compare(password, user.password);
    // password by user send 
    // user.password that stored in db

    if (!isMatchPassword) {
        return errorResponse(res, "Password is Wrong");
    }
    const payload = {
        userId: user.userId,
        userName: user.userName,
        email: user.email,
        gender: user.gender,
        mobile: user.mobile,
        userType: user.userType
    }

    const token = await jwt.sign(payload, process.env.SECRETE_KEY, { expiresIn: "7d" });

    user.token = token;
    await user.save();

    return successResponse(res, "Login SuccessFully", user);

}
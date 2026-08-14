import counterModel from "../model/counter.model.js"
import { errorResponse } from "./responses.js";

export const generateUniqueId = async (prefix) => {
    const counter = await counterModel.findOneAndUpdate(
        { model: prefix },
        { $inc: { sequence: 1 } },
        // { new: true, 
        {
            returnDocument: "after",//instead of new we used this is new version
            upsert: true
        }

    );

    return `${prefix}_${counter.sequence}`
}

export const parseDate = (dateString) => {
    if (!dateString) {
        return null;
    }

    const [day, month, year] = dateString.split("-");

    const date = new Date(year, month - 1, day);

    if (isNaN(date.getTime())) {
        return errorResponse(res, "Invalid date formate")

    }
}
import { generateUniqueId, parseDate } from "../util/index.js";
import { errorResponse, successResponse } from "../util/responses.js";
import taskModel from './../model/task.model.js';


export const createTask = async (req, res) => {

    try {
        const { title, description, status, priority, dueDate } = req.body;
        const taskId = await generateUniqueId("task");

        if (!title || !description || !status || !priority || !dueDate) {
            return errorResponse(res, "All Filed Are Required!");
        }

        const task = await taskModel.create({
            taskId,
            title,
            description,
            status,
            priority,
            dueDate: parseDate(dueDate)
        });

        if (!task) {
            return errorResponse(res, "Error creating in the task!");
        }

        return successResponse(res, "Successfully created the task!", task);
    }
    catch (error) {
        console.log(error);
        return errorResponse(res, "Error occured in createTask api");

    }

}

export const getTask = async (req, res) => {
    try {
        const { taskId } = req.body;

        if (!taskId) {
            return errorResponse(res, "TaskId is required");
        }

        const task = await taskModel.find({ isDeleted: false, taskId });

        if (!task) {
            return errorResponse(res, "No Task is present!");

        }

        return successResponse(res, "Task found", task);
    }
    catch (error) {
        console.log(error);
        return errorResponse(res, "Error occured in createTask api");
    }

}

export const getAllTask = async (req, res) => {

    try {
        const { page = 1, documentPerPage = 10, sort, searchTitle } = req.body;

        const query = { isDeleted: false };

        if (searchTitle) {
            query.$or = [
                {
                    title: {
                        $regex: searchTitle,
                        $options: "i"
                    },
                    description: {
                        $regex: searchTitle,
                        $options: "i"

                    }
                }

            ]
        }

        let sortOption = {};

        if (sort === "asc") {
            sortOption.createdAt = 1
        } else {
            sortOption.createdAt = -1
        }

        const skip = (Number(page - 1) * Number(documentPerPage));

        const task = await taskModel.find(query)
            .sort(sortOption)
            .limit(Number(documentPerPage))
            .skip(skip);

        const total = await taskModel.countDocuments(query);

        const totalPages = Math.ceil(total / documentPerPage);

        return successResponse(res, "Fetch all tasks",
            {
                task,
                pagination: {
                    totalDocumentsOfPage: total,
                    totalPages,
                    pageNumber: page
                }

            }
        )
    }
    catch (error) {
        console.log(error);
        return errorResponse(res, "Error occured in getAllApi", error);
    }

}

export const update = async (req, res) => {

    try {
        const { taskId, title, description, status, priority, dueDate } = req.body;

        if (!taskId) {
            return errorResponse(res, "task Id is required");
        }
        const task = await taskModel.findOne({ isDeleted: false, taskId });

        if (!task) {
            return errorResponse(res, "task is not present");
        }

        const updateTask = await taskModel.findOneAndUpdate(
            {
                taskId,
                isDeleted: false
            },

            {
                title,
                description,
                status,
                priority,
                dueDate: parseDate(dueDate)
            },
            {
                returnDocument: "after",
                // new: true

            }

        )

        if (!updateTask) {
            return errorResponse(res, "task not updated");
        }

        return successResponse(res, "Task is updated successfully!", updateTask);
    }
    catch (error) {
        console.log(error);
        return errorResponse(res, "Errror in uodateTask api", error);
    }
}

export const deleteTask = async (req, res) => {

    try {
        const { taskId } = req.body;

        if (!taskId) {
            return errorResponse(res, "task id is required");
        }

        const task = await taskModel.findOne({ taskId, isDeleted: false });

        if (!task) {
            return errorResponse(res, "task is not present");
        }

        const deletedTask = await taskModel.findOneAndUpdate(
            {
                taskId,
                isDeleted: false
            },
            {
                isDeleted: true
            },
            {
                returnDocument: "after"
            }
        )

        return successResponse(res, "Task deletd sucessfully!", task);
    }

    catch (error) {
        console.log(error);
        return errorResponse(res, "Erro in deleted api", error);
    }






}


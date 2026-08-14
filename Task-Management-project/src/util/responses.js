
export const successResponse = async (res, msg, data = {}) => {

    return res.status(200).json({
        msg,
        data
    });

}

export const errorResponse = async (res, msg) => {

    return res.status(400).json({
        msg,
    });

}


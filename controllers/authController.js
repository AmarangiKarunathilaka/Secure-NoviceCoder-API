import {catchAsyncError} from "../middlewars/catchAsyncError.js";
import fetch from "node-fetch";


export const resetPassword = catchAsyncError(async (req, res, next) => {
    const {email} = req.body;

    try {
        const response = await fetch(`https://${process.env.AUTH0_DOMAIN}/dbconnections/change_password`, {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({
                client_id: process.env.AUTH0_CLIENT_ID,
                email,
                connection: "Username-Password-Authentication",
            }),
        });

        const result = await response.text();
        res.json({message: result});
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

export const updateUser = catchAsyncError(async (req, res, next) => {
    const {userId, name} = req.body;

    try {
        // Get Management API Token
        const tokenResponse = await fetch(`https://${process.env.AUTH0_DOMAIN}/oauth/token`, {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({
                client_id: process.env.AUTH0_CLIENT_ID,
                client_secret: process.env.AUTH0_CLIENT_SECRET,
                audience: `https://${process.env.AUTH0_DOMAIN}/api/v2/`,
                grant_type: "client_credentials",
            }),
        });
        const {access_token} = await tokenResponse.json();

        // Update User
        const updateResponse = await fetch(`https://${process.env.AUTH0_DOMAIN}/api/v2/users/${userId}`, {
            method: "PATCH",
            headers: {
                "content-type": "application/json",
                "Authorization": `Bearer ${access_token}`,
            },
            body: JSON.stringify({name}),
        });

        const result = await updateResponse.json();
        res.json(result);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});
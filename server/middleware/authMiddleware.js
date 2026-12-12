
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Niste prijavljeni!"
            });
        }

        // Provera tokena
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Pronalaženje korisnika
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "Korisnik ne postoji!"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Nevažeći ili istekao token!"
        });
    }
};

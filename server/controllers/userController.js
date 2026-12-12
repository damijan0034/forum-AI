
import User from "../models/User.js";

export const updateProfile = async (req, res) => {
    try {
        const { username, email } = req.body;

        if (username === undefined && email === undefined) {
            return res.status(400).json({
                message: "Nema podataka za izmenu"
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "Korisnik nije pronađen"
            });
        }

        if (username !== undefined) {
            if (typeof username !== "string" || !username.trim()) {
                return res.status(400).json({
                    message: "Username ne može biti prazan"
                });
            }

            user.username = username.trim();
        }

        if (email !== undefined) {
            if (typeof email !== "string" || !email.trim()) {
                return res.status(400).json({
                    message: "Email ne može biti prazan"
                });
            }

            user.email = email.trim().toLowerCase();
        }

        const updatedUser = await user.save();

        res.status(200).json({
            _id: updatedUser._id,
            username: updatedUser.username,
            email: updatedUser.email,
            role: updatedUser.role
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Username ili email već postoji"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};

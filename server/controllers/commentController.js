import Comment from "../models/Comment.js";
import Post from "../models/Post.js";

export const createComment = async (req, res) => {
    try {
        const post = await Post.findById(req.params.postId);

        if (!post) {
            return res.status(404).json({
                message: "Objava nije pronađena"
            });
        }

        if (post.author.toString() === req.user.id) {
    return res.status(403).json({
        message: "Ne možete komentarisati sopstvenu objavu"
    });
}

        const comment = await Comment.create({
            content: req.body.content,
            author: req.user.id,
            post: req.params.postId
        });

        res.status(201).json(comment);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getComments = async (req, res) => {
    try {
        const comments = await Comment.find({
            post: req.params.postId
        })
        .populate("author", "username")
        .sort({ createdAt: -1 });

        res.status(200).json(comments);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const updateComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Komentar nije pronađen"
            });
        }

        if (comment.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Nemate dozvolu za izmenu"
            });
        }

        comment.content = req.body.content;

        const updatedComment = await comment.save();

        res.status(200).json(updatedComment);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Komentar nije pronađen"
            });
        }

        if (comment.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Nemate dozvolu za brisanje"
            });
        }

        await comment.deleteOne();

        res.status(200).json({
            message: "Komentar je uspešno obrisan"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
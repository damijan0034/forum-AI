
import Post from "../models/Post.js";



export const getPosts = async (req, res) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = 5;

        const search = req.query.search || "";
        const category = req.query.category || "";

        // Uslovi pretrage
        const filter = {};

        if (search.trim()) {
            const safeSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.$or = [
                {
                    title: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                },
                {
                    content: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                }
            ];
        }

        if (category && category !== "All") {
            filter.category = category;
        }

        // Ako nije tražena paginacija,
        // vraćamo sve objave (potrebno za Profile).
        if (req.query.page === undefined) {
            const posts = await Post.find(filter)
                .sort({ createdAt: -1 });

            return res.status(200).json(posts);
        }

        // Paginacija
        const totalPosts = await Post.countDocuments(filter);

        const totalPages = Math.max(
            1,
            Math.ceil(totalPosts / limit)
        );

        const currentPage = Math.min(page, totalPages);

        const posts = await Post.find(filter)
            .sort({ createdAt: -1 })
            .skip((currentPage - 1) * limit)
            .limit(limit);

        res.status(200).json({
            posts,
            currentPage,
            totalPages,
            totalPosts
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// CREATE POST
export const createPost = async (req, res) => {
    try {
        const { title, content, category } = req.body;

        const newPost = new Post({
            title,
            content,
            category,
            author: req.user._id
        });

        await newPost.save();

        res.status(201).json({
            message: "Tema je uspešno kreirana!",
            post: newPost
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getPost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate("author", "username ");

        if (!post) {
            return res.status(404).json({
                message: "Post nije pronađen"
            });
        }

        res.status(200).json(post);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


export const updatePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post nije pronađen"
            });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Nemate dozvolu za izmenu"
            });
        }

        if (req.body.title !== undefined) {
            post.title = req.body.title;
        }

        if (req.body.content !== undefined) {
            post.content = req.body.content;
        }

        if (req.body.category !== undefined) {
            post.category = req.body.category;
        }

        const updatedPost = await post.save();

        res.status(200).json(updatedPost);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



export const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post nije pronađen"
            });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Nemate dozvolu za brisanje"
            });
        }

        await post.deleteOne();

        res.status(200).json({
            message: "Objava je uspešno obrisana"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


export const toggleLike = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Objava nije pronađena"
            });
        }

        const userId = req.user.id;

        if (post.author.toString() === userId) {
    return res.status(403).json({
        message: "Ne možete lajkovati sopstvenu objavu"
    });
}

        const alreadyLiked = post.likes.some(
            (like) => like.toString() === userId
        );

        if (alreadyLiked) {
            post.likes = post.likes.filter(
                (like) => like.toString() !== userId
            );
        } else {
            post.likes.push(userId);
        }

        await post.save();

        res.status(200).json({
            likes: post.likes,
            likesCount: post.likes.length,
            liked: !alreadyLiked
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


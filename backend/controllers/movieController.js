let Movie = require("../models/movieModel")
let createMovie = async (req, res) => {
    try {
        let poster = {
            filename: req.files["poster"][0].filename,
            url: process.env.BASEURL + req.files["poster"][0].filename
        }
        let video = {
            filename: req.files["video"][0].filename,
            url: process.env.BASEURL + req.files["video"][0].filename
        }
        let newMovie = await Movie({ ...req.body, poster, video });
        await newMovie.save();
        res.json({ success: true, message: "Movie Created Successfully", data: newMovie })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}
let getMovies = async (req, res) => {
    try {
        let movies = await Movie.find();
        res.json({ success: true, message: "Movie Get Successfully", data: movies })

    } catch (error) {
        res.status(400).json({ success: false, message: error.message })
    }
}

let getMovie = async (req, res) => {
    try {
        let { encodeName } = req.params;
        let movie = await Movie.findOne({ encodeName });
        if (!movie) {
            return res.json({ success: false, message: "Movie not found" })
        }
        res.status(200).json({ success: true, message: "found", data: movie })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}
let updateMovies = async (req, res) => {
    try {
        let { id } = req.params;
        let movie = await Movie.findByIdAndUpdate(
            id,
            { "$set": { ...req.body } },
            { new: true }
        )
        if (!movie) {
            return res.status(404).json({ success: false, message: "Movie not found" });
        }
        res.status(200).json({ success: true, message: "Movie Update Successfully", data: movie })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}
let deleteMovies = async (req, res) => {
    try {
        let { id } = req.params;
        await Movie.findByIdAndDelete(id)
        res.status(200).json({ success: true, message: "Movie Details Deleted" });
    } catch (error) {
        res.status(404).json({ success: false, message: error.message })
    }

}
let FilterMovie = async (req, res) => {
    try {
        let { key, value } = req.params;
        let movie = await Movie.find({
            [key]: {
                "$in": value
            }
        });
        if (!movie) {
            return res.json({ success: false, message: "Movie not found" })
        }
        res.status(200).json({ success: true, message: "found", data: movie })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}
let FilterMovieQuery = async (req, res) => {
    try {
        const { langauage, category } = req.query;

        let filter = [];
        if (langauage != "null" && langauage) {
            console.log("langauage", langauage)
            filter.push({ langauage: { $in: langauage.split(",").map(l => new RegExp(`^${l}$`, "i")) } })
            // {langauage:[hindi,english]}
        }

        if (category != "null" && category) {
            console.log("category", category)
            filter.push({ category: { $in: category.split(",").map(l => new RegExp(`^${l}$`, "i")) } })

        }
        console.log("filter", filter)

        const movies = await Movie.find({
            "$and": [...filter]
        });
        res.status(200).json({ success: true, message: "filter", data: movies, });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}


module.exports = { createMovie, getMovies, getMovie, updateMovies, deleteMovies, FilterMovie, FilterMovieQuery }

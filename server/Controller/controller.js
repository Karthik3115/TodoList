import Task from "../Model/model.js";

export const addTask = async (req, res) => {
    try {
        const data = new Task(req.body);
        await data.save();
        res.status(201).json({ mess: "data has been stored" });
    } catch (err) {
        res.status(500).json({ mess: err.message });
    }
}

export const getTask = async (req, res) => {
    try {
        const data = await Task.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err });
    }
}
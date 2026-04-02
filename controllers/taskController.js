import mongoose from "mongoose";
import Task from "../models/taskModel.js"

export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, user: req.user._id });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// export const getTasks = async (req, res, next) => {
//   try {
//     const filter = { user: req.user._id };
//     if (req.query.status) filter.status = req.query.status;

//     const tasks = await Task.find(filter).sort({ createdAt: -1 });
//     res.json(tasks);
//   } catch (error) {
//     next(error);
//   }
// };

export const getTasks = async (req, res, next) => {
  try {

    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: 'User context missing. Please log in again.' });
    }

    //  The Filter: Convert the ID to a proper Mongoose ObjectId to be 100% safe
    const filter = { user: new mongoose.Types.ObjectId(req.user._id) };
    
    //  Optional Status Filter
    if (req.query.status) {
      filter.status = req.query.status;
    }

    // Fetch Tasks
    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    
    res.status(200).json(tasks);

  } catch (error) {
    next(error);
  }
};


export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { returnDocument: 'after', runValidators: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};
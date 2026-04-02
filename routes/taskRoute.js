import {Router} from 'express';
import authenticate from '../middleware/authenticate.js';
import { createTask, deleteTask, getTask, getTasks, updateTask } from '../controllers/taskController.js';


const router = Router();

router.get('/', authenticate, getTasks);
router.post('/', authenticate, createTask);
router.get('/:id', authenticate, getTask);
router.put('/:id', authenticate, updateTask);
router.delete('/:id', authenticate, deleteTask);

export default router;
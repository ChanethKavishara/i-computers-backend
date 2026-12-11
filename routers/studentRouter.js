import express from 'express';
import Student from '../models/student.js';
import { createStudent, getStudents, createStudentAsy } from '../controllers/studentController.js';

const studentRouter = express.Router();

studentRouter.get('/',getStudents);

studentRouter.post('/',createStudentAsy);

export default studentRouter;
import express from 'express';
import {
    addLecture,
    createCourse,
    deleteCourse,
    deleteLecture,
    getAllCourses,
    getCourseLectures
} from '../controllers/courseController.js';
import singleUpload from '../middlewars/multer.js';
import {checkJwtAuth0, extractPermissions, requirePermission} from "../middlewars/auth0.js";

const router = express.Router();

//Get all courses without lectures
router.get('/courses', getAllCourses);

//create new course - admin
router.post('/createcourse', checkJwtAuth0, extractPermissions, requirePermission("create:course"), singleUpload, createCourse);

//add lecture, delete course, get course details
router.get('/course/:id', getCourseLectures);
router.post('/course/:id', checkJwtAuth0, extractPermissions, requirePermission("create:lecturer"), singleUpload, addLecture);
router.delete('/course/:id', checkJwtAuth0, extractPermissions, requirePermission("delete:course"), deleteCourse);


//delete lecture
router.delete('/lecture', checkJwtAuth0, extractPermissions, requirePermission("delete:lecturer"), deleteLecture);

export default router; 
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
import {checkJwtAuth0, checkScopesAuth0} from "../middlewars/auth0.js";

const router = express.Router();

//Get all courses without lectures
router.get('/courses', getAllCourses);

//create new course - admin
router.post('/createcourse', checkJwtAuth0, checkScopesAuth0("create:course"), singleUpload, createCourse);

//add lecture, delete course, get course details
router.get('/course/:id', getCourseLectures);
router.post('/course/:id', checkJwtAuth0, checkScopesAuth0("create:lecturer"), singleUpload, addLecture);
router.delete('/course/:id', checkJwtAuth0, checkScopesAuth0("delete:course"), deleteCourse);


//delete lecture
router.delete('/lecture', checkJwtAuth0, checkScopesAuth0("delete:lecturer"), deleteLecture);

export default router; 
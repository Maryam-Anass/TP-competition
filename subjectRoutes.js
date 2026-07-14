const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');
const upload = require('../Utils/upload');

router.get('/:subjectId/lectures', subjectController.getSubjectLectures);
router.get('/:subjectId/videos', subjectController.getSubjectVideos);
router.get('/:subjectId/notes', subjectController.getSubjectNotes);
router.get('/:subjectId/exams', subjectController.getSubjectExams);


// For admins
router.get('/:subjectId/videos', subjectController.addSubjectVideo);
router.get('/:subjectId/notes', upload.single('noteFile'), subjectController.uploadSubjectNote);

router.post('/:subjectId/upload-media', upload.single('mediaFile'), subjectController.uploadMediaSmartAutoSort);

module.exports = router;
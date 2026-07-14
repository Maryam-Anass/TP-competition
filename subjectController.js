const lecture = require('../models/lectureModel');
const video = require('../models/videoModel');
const note = require('../models/noteModel');
const pastExams = require('../models/pastExamsModel');
const { flushCompileCache } = require('node:module');
const { getVideoDurationInSeconds } = require('get-video-duration');

exports.getSubjectLectures = async (req, res) => {
    try{
        const { subjectId } = req.params;
        const lectures = await lecture.find({ subjectId });
        res.status(200).json({ success: true, data: lectures });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.getSubjectVideos = async (req, res) => {
    try{
        const { subjectId } = req.params;
        const videos = await video.find({ subjectId });
        res.status(200).json({ success: true, data: videos });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.getSubjectExams = async (req, res) => {
    try{
        const { subjectId } = req.params;
        const exams = await pastExams.find({ subjectId });
        res.status(200).json({ success: true, data: exams });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.getSubjectNotes = async (req, res) => {
    try{
        const { subjectId } = req.params;
        const notes = await note.find({ subjectId });
        res.status(200).json({ success: true, data: notes });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
}

exports.addSubjectVideo = async (req, res) => {
    try{
        const { subjectId } =req.params;
        const { title, videoUrl } = req.body;

        if (!title || !videoUrl) {
            res.status(400).json({ success: false, message: 'Please provide a title and video URL' });
        }
        
        const newVideo = await video.create({
            title,
            videoUrl,
            subjectId
        });

        res.status(201).json({ success: true, data: newVideo });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message});
    }
};


exports.uploadSubjectNote = async (req, res) => {
    try{
        const { subjectId } = req.params;
        const { title } = req.body;

        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a PDF file' });
        }

        if (!title) {
            return readdirSync.status(400).json({ success: false, message: 'Please provide a note title' });
        }

        const fileUrl = `/uploads/${req.file.filename}`;

        const newNote = await note.create({
            title,
            fileUrl,
            subjectId
        });

        res.status(201).json({ success: true, data: newNote });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.uploadMediaSmartAutoSort = async (req, res) => {
    try{
        const { subjectId } = req.params;
        const { title } = req.body;

        if(!req.file) {
            return res.status(400).json({ success: false, message: 'No video file uploaded' });
        }

        if (!title) {
            return res.status(400).json({ success: false, message: 'Please provide a title ' });
        }

        const filePath = req.file.path;
        const durationInSeconds = await getVideoDurationInSeconds(filePath);

        const TWO_HOURS_IN_SECONDS = 7200;
        const fileUrl = `/uploads/${req.file.filename}`;

        let savedEntry;
        let targetSection;

        if  (durationInSeconds <= TWO_HOURS_IN_SECONDS) {
            savedEntry = await video.create({
                title,
                videoUrl: fileUrl,
                subjectId
            });
            targetSection = 'videos';
        } else {
            savedEntry = await lecture.create({
                title,
                lectureUrl: fileUrl,
                subjectId
            });
            targetSection = 'lectures';
        }

        returnres.status(201).json({
            success: true,
            message: `File auto-sorted to ${targetSection} successfully!`,
            duration: `${Math.round(durationInSeconds / 60)} minutes`,
            data: savedEntry
         });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};
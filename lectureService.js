const Lecture = require('../models/lectureModel');

const fetchAllLectures = async () => {
    return await Lecture.find();
};

module.exports = { fetchAllLectures };
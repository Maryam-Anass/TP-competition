const lectureService = require('../services/lectureService');

const getAllLectures = async (req, res) => {
    try{
        const lectures = await lectureService.fetchAllLectures();
        return res.status(200).json({ success: true, data: lectures });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Server Error' });
    }
};

module.exports = { getAllLectures };
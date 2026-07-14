const express = require('express');
const app = express();
const connectDB = require('./db/connect')
const lectureRoutes = require('./routes/lectureRoutes');
const subjectRoutes = require('./routes/subjectRoutes');

app.use(express.json());

app.use('/uploads', express.static('public/uploads'));
app.use('/api/subjects', subjectRoutes);
app.use('/api/lectures', lectureRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try{
        await connectDB();
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (error) {
        console.error('Database connection failed: ', error.message);
        rpocess.exit(1);
    }
};

startServer();


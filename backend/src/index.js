require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const reviewRoutes = require('./routes/reviewRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/review', reviewRoutes);

app.use((err, req, res, next) => {
    console.error('[Error Details]', err.message);
    res.status(err.status || 500).json({ success: false, error: err.message });
});

app.listen(PORT, () => {
    console.log(`Code Review Backend running on port ${PORT}`);
});

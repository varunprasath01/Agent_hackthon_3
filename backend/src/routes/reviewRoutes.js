const express = require('express');
const router = express.Router();
const { analyzeCode } = require('../services/reviewService');

router.post('/analyze', async (req, res, next) => {
    try {
        const { code, language } = req.body;
        if (!code || !language) {
            throw { status: 400, message: 'Please provide both source code and programming language.' };
        }
        const result = await analyzeCode(code, language);
        res.json({ success: true, data: result });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

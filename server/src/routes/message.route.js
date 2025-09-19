import express from 'express';

const router = express.Router();

// Example routes for messages
router.get('/', (req, res) => {
    res.send('Get all messages');
});

export default router;
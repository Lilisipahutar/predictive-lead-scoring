const express = require('express');
const router = express.Router();
const handler = require('./handler');
const validator = require('./validator');
const { validate } = require('../../middleware/validator');
const { authenticate } = require('../../middleware/auth');

/**
 * @swagger
 * /score:
 * post:
 * summary: Calculate score for a lead
 */
router.post('/', authenticate, validate(validator.calculateScoreSchema), handler.calculateScore);
router.post('/calculate/:leadId', authenticate, handler.calculateScore);

/**
 * @swagger
 * /score/batch:
 * post:
 * summary: Calculate scores for multiple leads
 */
router.post('/batch', authenticate, validate(validator.batchScoreSchema), handler.calculateScoresBatch);
router.get('/lead/:leadId', authenticate, handler.getScoreByLeadId);
router.get('/', authenticate, handler.getScores);

module.exports = router;
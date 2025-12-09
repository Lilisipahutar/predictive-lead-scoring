const express = require('express');
const router = express.Router();
const handler = require('./handler');
const validator = require('./validator');
const { validate } = require('../../middleware/validator');
const { authenticate } = require('../../middleware/auth');

router.get('/', authenticate, handler.getOutcomes);
router.get('/statistics', authenticate, handler.getOutcomesStatistics);
router.get('/lead/:leadId', authenticate, handler.getOutcomeByLeadId);
router.post('/', authenticate, validate(validator.createOutcomeSchema), handler.createOutcome);
router.put('/:id', authenticate, validate(validator.updateOutcomeSchema), handler.updateOutcome);

module.exports = router;
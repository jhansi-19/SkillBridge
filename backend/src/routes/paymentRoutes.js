const express = require('express');
const paymentController = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', paymentController.getPayments);
router.post('/:projectId/fund', authorize('client', 'admin'), paymentController.fundProject);
router.post('/:projectId/release', authorize('client', 'admin'), paymentController.releasePayment);
router.post(
  '/:projectId/complete',
  authorize('client', 'admin'),
  paymentController.completeProject
);
router.post(
  '/:projectId/milestones',
  authorize('client', 'admin'),
  paymentController.addMilestone
);

module.exports = router;

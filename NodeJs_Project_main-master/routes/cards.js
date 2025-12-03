const express = require('express');
const router = express.Router();

const {
  getAllCards,
  getMyCards,
  getCardById,
  createCard,
  updateCard,
  likeCard,
  deleteCard,
  changeBizNumber
} = require('../controllers/cardsController');

const {
  authenticateToken,
  requireBusiness,
  requireAdmin,
  requireCardOwnershipOrAdmin
} = require('../middleware/auth');

const {
  validate,
  cardValidationSchemas
} = require('../middleware/validation');

const { asyncHandler } = require('../middleware/errorHandler');

router.get('/', asyncHandler(getAllCards));
router.get('/my-cards', authenticateToken, asyncHandler(getMyCards));
router.get('/:id', asyncHandler(getCardById));

router.post(
  '/',
  authenticateToken,
  requireBusiness,
  validate(cardValidationSchemas.create),
  asyncHandler(createCard)
);

router.put(
  '/:id',
  authenticateToken,
  requireCardOwnershipOrAdmin,
  validate(cardValidationSchemas.update),
  asyncHandler(updateCard)
);

router.patch('/:id', authenticateToken, asyncHandler(likeCard));

router.delete('/:id', authenticateToken, requireCardOwnershipOrAdmin, asyncHandler(deleteCard));

router.patch(
  '/:id/biz-number',
  authenticateToken,
  requireAdmin,
  validate(cardValidationSchemas.changeBizNumber),
  asyncHandler(changeBizNumber)
);

module.exports = router;


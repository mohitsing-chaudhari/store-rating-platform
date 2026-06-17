const { body } = require('express-validator');

const storeValidationRules = [
  body('name')
    .notEmpty()
    .withMessage('Store name is required')
    .isLength({ max: 255 })
    .withMessage('Store name cannot exceed 255 characters'),
  body('email')
    .isEmail()
    .withMessage('Must be a valid email address'),
  body('address')
    .optional()
    .isLength({ max: 400 })
    .withMessage('Address cannot exceed 400 characters'),
  body('ownerId')
    .isUUID()
    .withMessage('Owner ID must be a valid UUID'),
];

module.exports = {
  storeValidationRules,
};

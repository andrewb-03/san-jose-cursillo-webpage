const { validationResult } = require('express-validator');

/**
 * Run after express-validator chains. Returns 400 with all field errors
 * if validation failed, otherwise calls next().
 */
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

module.exports = validate;

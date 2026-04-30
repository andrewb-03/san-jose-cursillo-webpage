/**
 * Central error handler. Catches anything passed to next(err).
 * Never leaks stack traces in production.
 */
function errorHandler(err, _req, res, _next) {
  const isDev = process.env.NODE_ENV === 'development';

  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    error: message,
    ...(isDev && { stack: err.stack }),
  });
}

module.exports = errorHandler;

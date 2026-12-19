export function notFound(_req, res) {
  res.status(404).json({ success: false, error: { message: 'Route not found.' } });
}
export function errorHandler(error, _req, res, _next) {
  if (error.name === 'ZodError')
    return res.status(400).json({
      success: false,
      error: {
        message: 'Invalid request.',
        details: error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
      },
    });
  if (error.name === 'CastError')
    return res
      .status(400)
      .json({ success: false, error: { message: 'The requested identifier is invalid.' } });
  if (error.code === 11000)
    return res
      .status(409)
      .json({ success: false, error: { message: 'A record with that value already exists.' } });
  const status = Number(error.status) || 500;
  if (status >= 500) console.error('Server error:', error);
  res.status(status).json({
    success: false,
    error: { message: status >= 500 ? 'An unexpected server error occurred.' : error.message },
  });
}

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    return res.status(400).json({ 
      error: Object.values(err.errors).map(val => val.message) 
    });
  }

  // Mongoose duplicate key (e.g., email)
  if (err.code === 11000) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
};

export default errorHandler;
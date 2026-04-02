import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const authenticate = async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authorization token required.' });
  }

  try {
    const token = authorization.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({ error: 'User not found or account deactivated' });
    }

    req.user = user;
    next();
  } catch (error) {
    // Handle specific JWT errors (Expired vs. Invalid)
    const errorMessage = error.name === 'TokenExpiredError' 
      ? 'Token has expired' 
      : 'Invalid or tampered token';

    return res.status(401).json({ error: errorMessage });
  }
};

export default authenticate;
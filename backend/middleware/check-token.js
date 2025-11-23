const jwt = require('jsonwebtoken');

const checkToken = roles => {
  return (req, res, next) => {
    try {
      if (!req.headers.authorization) {
        return res.status(403).json({ message: 'you are not authorized' });
      }
      const token = req.headers.authorization.split(' ')[1];
      const decorder = jwt.verify(token, process.env.SECRET_KEY);
      console.log(decorder);
      if (!roles.includes(decorder.role)) {
        return res.status(403).json({ message: 'you are not authorized' });
      }
      req.user = decorder;

      next();
    } catch {
      return res.status(403).json({ message: 'you are not authorized' });
    }
  };
};
module.exports = checkToken;

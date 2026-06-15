module.exports = allowedRoles => (req, res, next) => {
  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  if (!req.session.user || !roles.includes(req.session.user.role)) {
    return res.status(403).render('pages/error', { message: 'Brak dostępu.' });
  }
  next();
};

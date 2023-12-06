module.exports = function(req, res, next) {
  if (process.env.NODE_ENV === 'production' && !req.session.currentUser) {
    res.redirect("/auth/signin");
  } else {
    next();
  }
};
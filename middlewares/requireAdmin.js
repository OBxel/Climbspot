module.exports = function (req, res, next) {
  const user = req.session.currentUser;
  if (!user) return res.redirect("/auth/signin");
  if (user.role !== "admin") return res.status(403).send("Accès refusé");
  next();
};

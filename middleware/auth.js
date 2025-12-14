// Middleware de autenticação fake
// Simula usuário logado através de header ou query param

const authMiddleware = (req, res, next) => {
  // Verifica se tem userId no header ou query
  const userId = req.headers['x-user-id'] || req.query.userId;
  
  if (!userId) {
    return res.status(401).json({ 
      error: 'Autenticação necessária',
      message: 'Envie x-user-id no header ou userId como query param'
    });
  }

  // Adiciona userId ao request
  req.userId = userId;
  next();
};

// Middleware opcional (não valida, apenas adiciona se existir)
const optionalAuth = (req, res, next) => {
  const userId = req.headers['x-user-id'] || req.query.userId;
  if (userId) {
    req.userId = userId;
  }
  next();
};

module.exports = {
  authMiddleware,
  optionalAuth
};

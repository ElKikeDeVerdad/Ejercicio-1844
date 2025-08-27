import jwt from 'jsonwebtoken';

export const isUser = (req, res, next) => {
  const { authorization } = req.headers;

  console.log("en isUser ", typeof authorization, authorization);

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({ resposta: "Falta header de autorización o formato inválido" });
  }

  try {
    const token = authorization.split(' ')[1]; // Extrae el token después de "Bearer"
    const decoded = jwt.verify(token, process.env.SEGREDO);

    console.log("Token decodificado:", decoded);

    const { usuario, email } = decoded;

    const usuarioValido = usuario === 'kike' && email === 'kike@kike.com';

    if (!usuarioValido) {
      return res.status(403).json({ resposta: "Usuario o contraseña incorrectos" });
    }

    // Guarda el usuario en la request por si se necesita después
    req.usuario = { usuario, email };

    next(); // Usuario autorizado, sigue al siguiente middleware o ruta
  } catch (error) {
    console.error("Error al verificar token:", error.message);
    return res.status(403).json({ resposta: "Token inválido o expirado" });
  }
};
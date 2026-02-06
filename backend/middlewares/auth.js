import jwt from "jsonwebtoken";
import m_usuario from "../models/m_usuario.js";

export const protect = async (req, res, next) => {
  let token;

  // 1. Verifica si el token esta presente en los headers de autorizacion
  // El formato esperado es: Authorization : Bearer <TOKEN>
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // 2. Obtiene el token (Eliminando la palabra Bearer y el espacio)
      token = req.headers.authorization.split(" ")[1];

      // 3. Decodifica el token
      // Verifica la firma y la expiracion usando tu palabra secreta
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Adjuntar el Usuario a la petición (CORREGIDO Y SEGURO) 
      // Buscamos al usuario por el ID que venía dentro del token.
      // Al no poner 'attributes: include...', Sequelize respeta tu modelo
      // y NO trae la contraseña.
      const usuarioEncontrado = await m_usuario.findByPk(decoded.usuario.id);

      // Verificación extra: El token puede ser válido (no expiró), 
      // pero el usuario pudo haber sido borrado de la BD hace 5 minutos.
      if (!usuarioEncontrado) {
        // Lanzamos error para que caiga en el catch de abajo
        throw new Error("El usuario dueño de este token ya no existe.");
      }

      // 5. ¡Paso Clave! Guardamos al usuario en la request (req)
      // Esto permite que 'checkRole' o tus controladores accedan a 'req.user.rol' o 'req.user.id'
      req.user = usuarioEncontrado;

      // 6. Continuar el flujo al siguiente middleware o controlador
      next();

    } catch (error) {
      console.error("Error en protect middleware:", error.message);
      
      // Si el error es por token expirado o inválido, o usuario no encontrado
      return res.status(401).json({
        success: false,
        message: "No autorizado: Token inválido, expirado o usuario inexistente.",
      });
    }
  }

  // Si ni siquiera traía el token en el header
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No autorizado, no se envió ningún token.",
    });
  }
};
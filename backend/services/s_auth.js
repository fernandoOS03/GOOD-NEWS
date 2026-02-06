import m_usuario from "../models/m_usuario.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const loginUser = async (email, contrasenia) => {
  //Busca Usuario (Incluyendo la contrasenia que esta en 'select : false')
  const user = await m_usuario.findOne({
    where: { email },
    attributes: { include: ['contrasenia'] }
  });

  if (!user) {
    throw new Error("Credenciales Incorrectas");
  }
  //Verifica la contraseña hasheada
  const isMatch = await bcrypt.compare(contrasenia, user.contrasenia);

  if (!isMatch) {
    throw new Error("Credenciales Invalidas");
  }

  //Genera el payload y el JWT
  const payload = {
    usuario: {
      id: user.id,
      rol: user.rol,
    },
  };

  // Generacion del token
  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  )

  return { token, rol: user.rol, user: {id: user.id, nombres: user.nombres, apellidos: user.apellidos, email: user.email, } };
};

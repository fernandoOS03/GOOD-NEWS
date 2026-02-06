import 'dotenv/config'; // Para leer las variables de entorno (.env)
import database from '../config/db.js';
import bcrypt from 'bcrypt';

// Importamos los modelos necesarios
import Sede from '../models/m_sede.js';
import Cargo from '../models/m_cargo.js';
import Ministro from '../models/m_ministro.js';
import Usuario from '../models/m_usuario.js';

const seedDatabase = async () => {
    try {
        // 1. Conectamos a la DB (sin force ni alter, solo conexión)
        await database.authenticate();
        console.log('✅ Conectado a la DB para sembrar datos.');

        // 2. Crear CARGOS (Necesarios para el Ministro)
        // Usamos bulkCreate para crear varios de una vez
        const cargos = await Cargo.bulkCreate([
            { nombre: 'Pastor Principal', descripcion: 'Encargado general' },
            { nombre: 'Administrador', descripcion: 'Administrador del sistema' },
            { nombre: 'Ministro de Alabanza', descripcion: 'Líder de música' }
        ]);
        console.log('🌱 Cargos creados.');

        // 3. Crear SEDES (Necesaria para el Ministro)
        const sede = await Sede.create({
            nombre: 'Sede Central Lima',
            direccion: 'Av. Arequipa 1234', // Ajusta según tu modelo (ubicacion/direccion)
            ubicacion: 'Lima, Perú',       // Ajusta según tus campos reales
            telefono: '01-222-3333',
            tipo: 'NACIONAL'
        });
        console.log('🌱 Sede creada.');

        // 4. Crear MINISTRO (Perfil del usuario)
        // Asignamos el ID del cargo "Administrador" (índice 1 del array cargos)
        const ministro = await Ministro.create({
            nombres: 'Super',
            apellidos: 'Admin',
            fotoUrl: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', // Foto dummy
            nroTelefono: '999888777',
            cargoId: cargos[1].id, // ID del Administrador
            sedeId: sede.id        // ID de la Sede creada
        });
        console.log('🌱 Ministro creado.');

       // 5. Crear USUARIO (Login)
        const salt = await bcrypt.genSalt(10);
        // OJO: Asegúrate que la propiedad coincida con tu modelo (contrasenia vs password)
        const hashPassword = await bcrypt.hash('admin123', salt);

        await Usuario.create({
            nombres: 'Super',       // Agregado: Requerido por el modelo
            apellidos: 'Admin',     // Agregado: Requerido por el modelo
            dni: '00000000',        // Agregado: Requerido por el modelo
            email: 'admin@iglesia.com',
            contrasenia: hashPassword, // CORREGIDO: cambiamos 'password' por 'contrasenia'
            rol: 'admin',
            ministroId: ministro.id
        });
        console.log('🌱 Usuario Admin creado: admin@iglesia.com / admin123');
        
        console.log('🚀 ¡Semillas plantadas con éxito!');
        process.exit(0); // Terminamos el proceso exitosamente

    } catch (error) {
        console.error('❌ Error al sembrar datos:', error);
        process.exit(1); // Terminamos con error
    }
};

seedDatabase();
import app from './app.js';
import { connection } from './config/connection.js';

const PORT = process.env.PORT;

const startServer = async () => {
    try {
        let force = false
        await connection({force}); 
        console.log('Base de datos conectada exitosamente');

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el Puerto: ${PORT}`);
        });

    } catch (error) {
        console.error("Fallo crítico al iniciar el servidor:", error);
        process.exit(1);
    }
};

startServer();
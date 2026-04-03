const pool = require('./db');

// Obtener todos los usuarios
const obtenerUsuarios = async () => {
    try {
        const resultado = await pool.query('SELECT * FROM usuarios');
        console.log('Todos los usuarios:');
        console.log(resultado.rows);
    } catch (error) {
        console.log('Error al obtener usuarios:');
        console.log(error.message);
    }
};

const obtenerUsuarioPorEmail = async (email) => {
    try {
        const consulta = 'SELECT * FROM usuarios WHERE email = $1';
        const valores = [email];

        const resultado = await pool.query(consulta, valores);

        console.log(`Resultado para: ${email}`);
        console.log(resultado.rows);
    } catch (error) {
        console.log('Error al buscar usuario:');
        console.log(error.message);
    }
};

const ejecutar = async () => {
    console.log('Iniciando consultas...');

    await obtenerUsuarios();
    await obtenerUsuarioPorEmail('ana.garcia@example.com');
    await obtenerUsuarioPorEmail('noexiste@example.com');

    await pool.end();
};

ejecutar();
import bcrypt from 'bcrypt';
import pool from "../config/db.js";
import jwt from "jsonwebtoken";

async function createTestUsers() {
  console.log('🚀 Creando usuarios de prueba...');
  
  const testUsers = [
    {
      username: 'admin',
      email: 'admin@correo.com', 
      password: '123'
    },
    {
      username: 'user',
      email: 'user@correo.com',
      password: '123'
    }
  ];

  try {
    for (const user of testUsers) {
      // Verificar si ya existe
      const existing = await pool.query(
        'SELECT id FROM usuario WHERE nombre = $1',
        [user.username]
      );

      if (existing.rows.length === 0) {
        // Crear hash de la contraseña
        const passwordHash = await bcrypt.hash(user.password, 10);
        
        // Insertar usuario
        await pool.query(
          'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3)',
          [user.username, user.email, passwordHash]
        );
        
        console.log(`✅ Usuario creado: ${user.username} / ${user.password}`);
      } else {
        console.log(`⚠️ Usuario ${user.username} ya existe`);
      }
    }
    
    console.log('\n🎉 Usuarios de prueba creados!');
    console.log('📝 Credenciales para testing:');
    console.log('   admin / admin123');
    console.log('   usuario1 / password123');
    console.log('   demo / demo123');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await pool.end();
    console.log('🔚 Conexión cerrada');
  }
}

createTestUsers();
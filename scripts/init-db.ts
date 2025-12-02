import 'dotenv/config'; 
import fs from 'fs';
import path from 'path';
import sql from '../src/repositories/postgres'; 

async function initializeDatabase() {
    try {
        console.log('Reading schema.sql file...');
        const schemaPath = path.join(__dirname, '..', 'src', 'repositories', 'postgres', 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
        
        console.log('Executing database initialization script...');
        await sql.unsafe(schemaSql); 
        
        console.log('Database initialized successfully!');
    } catch (error) {
        console.error('Failed to initialize database:', error);
        process.exit(1);
    } finally {
        await sql.end(); 
    }
}

initializeDatabase();

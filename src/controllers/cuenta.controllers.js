import { pool } from '../config/db.js';

export const verUsusarios = async (req,res) => {
    try{
        const  rows = await pool.query(
            `SELECT
                *
            FROM empresa
            `
        );
        res.json(rows);
    } catch (error){
         console.error("Error al obtener datos:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
}
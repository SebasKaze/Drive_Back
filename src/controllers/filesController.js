import s3 from "../config/s3.js";
import pool from "../config/db.js";

export async function uploadFile(req, res) {
  const { userId, folderId } = req.body;
  const file = req.file;
  
  const params = {
    Bucket: process.env.S3_BUCKET,
    Key: `uploads/${userId}/${file.originalname}`,
    Body: file.buffer,
  };

  try {
    const data = await s3.upload(params).promise();
    await pool.query(
      "INSERT INTO files (folder_id, owner_id, file_name, s3_key, size) VALUES ($1,$2,$3,$4,$5)",
      [folderId, userId, file.originalname, data.Key, file.size]
    );
    res.json({ message: "Archivo subido con éxito", url: data.Location });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

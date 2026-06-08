import { Request, Response } from "express";
import { pool } from "../database/connection";

export const getCidades = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  try {
    const result = await pool.query(`
      SELECT c.*, p.nome AS pais_nome
      FROM cidade c
      LEFT JOIN pais p ON c.pais_id = p.id
      WHERE c.usuario_id = $1
      ORDER BY c.nome
    `, [usuarioId]);
    return res.json(result.rows);
  } catch (err) {
    console.log("Erro getCidades:", err);
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const postCidades = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { nome, populacao, latitude, longitude, pais_id } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO cidade (nome, populacao, latitude, longitude, pais_id, usuario_id)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [nome, populacao, latitude, longitude, pais_id, usuarioId]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log("Erro postCidades:", err);
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const deleteCidades = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM cidade WHERE id = $1 AND usuario_id = $2", [id, usuarioId]);
    return res.status(200).json({ message: "Cidade deletada com sucesso." });
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const updateCidades = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { id } = req.params;
  const { nome, populacao, latitude, longitude, pais_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE cidade SET nome = $1, populacao = $2, latitude = $3, longitude = $4, 
       pais_id = $5 WHERE id = $6 AND usuario_id = $7 RETURNING *`,
      [nome, populacao, latitude, longitude, pais_id, id, usuarioId]
    );
    return res.status(200).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};
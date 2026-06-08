import { Request, Response } from "express";
import { pool } from "../database/connection";

export const getPaises = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  try {
    const result = await pool.query(`
      SELECT p.*, c.nome AS continente_nome 
      FROM pais p
      LEFT JOIN continente c ON p.continente_id = c.id
      WHERE p.usuario_id = $1
      ORDER BY p.nome
    `, [usuarioId]);
    return res.json(result.rows);
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const postPaises = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { nome, populacao, idioma_oficial, moeda, continente_id, bandeira } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO pais (nome, populacao, idioma_oficial, moeda, continente_id, bandeira, usuario_id) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [nome, populacao, idioma_oficial, moeda, continente_id, bandeira, usuarioId]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const deletePaises = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM pais WHERE id = $1 AND usuario_id = $2", [id, usuarioId]);
    return res.status(200).json({ message: "País deletado com sucesso." });
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const updatePaises = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { id } = req.params;
  const { nome, populacao, idioma_oficial, moeda, continente_id, bandeira } = req.body;
  try {
    const result = await pool.query(
      `UPDATE pais SET nome = $1, populacao = $2, idioma_oficial = $3, moeda = $4, 
       continente_id = $5, bandeira = $6 WHERE id = $7 AND usuario_id = $8 RETURNING *`,
      [nome, populacao, idioma_oficial, moeda, continente_id, bandeira, id, usuarioId]
    );
    return res.status(200).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};
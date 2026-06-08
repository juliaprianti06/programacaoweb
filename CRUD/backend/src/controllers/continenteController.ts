import { Request, Response } from "express";
import { pool } from "../database/connection";

export const getContinentes = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  try {
    const result = await pool.query(
      "SELECT * FROM continente WHERE usuario_id = $1 ORDER BY nome",
      [usuarioId]
    );
    return res.json(result.rows);
  } catch (err) {
    console.log("Erro:", err);
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const postContinentes = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { nome, descricao } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO continente (nome, descricao, usuario_id) VALUES ($1, $2, $3) RETURNING *",
      [nome, descricao, usuarioId]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const deletarContinentes = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { id } = req.params;
  try {
    await pool.query(
      "DELETE FROM continente WHERE id = $1 AND usuario_id = $2",
      [id, usuarioId]
    );
    return res.status(200).json({ message: "Continente deletado com sucesso." });
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const updateContinentes = async (req: Request, res: Response) => {
  const usuarioId = (req as any).usuarioId;
  const { id } = req.params;
  const { nome, descricao } = req.body;
  try {
    const result = await pool.query(
      "UPDATE continente SET nome = $1, descricao = $2 WHERE id = $3 AND usuario_id = $4 RETURNING *",
      [nome, descricao, id, usuarioId]
    );
    return res.status(200).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};
import {Request, Response} from "express";
import bycript from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../database/connection";

export const login = async(req: Request, res:Response ) => {
    const {email, senha} = req.body

try {
    const result = await pool.query(
        "select * from usuario where email = $1", [email]
    );
    if (result.rows.length === 0) {
        return res.status(401).json({error: "Emaill ou senha inválidos"});
    }

    const usuario = result.rows[0];
    const senhaCerta = await bycript.compare(senha, usuario.senha);

    if (!senhaCerta){
        return res.status(401).json({ error: "Email ou senha inválidos"});
    }

    const token =jwt.sign(
        {id: usuario.id, email: usuario.email},
        process.env.JWT_SECRET as string,
        {expiresIn: "8h"}
    );

    return res.json({
        token,
        usuario:{
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
        }
    });
     } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }
};

export const cadastro = async(req: Request, res: Response) =>{
    const {nome, email, senha} = req.body

try {
    const emailExistente = await pool.query(
        "select id from usuario where email = $1", [email]
    );

    if (emailExistente.rows.length > 0){
        return res.status(409).json({error: "Email já cadastrado"})
    };
    
    const hash = await bycript.hash(senha, 10);
    const result = await pool.query(
      "insert into usuario (nome, email, senha) values ($1, $2, $3) returning id, nome, email",
      [nome, email, hash]
    );

    const token = jwt.sign(
        {id : result.rows[0]. id, email: result.rows[0].email},
        process.env.JWT_SECRET as string,
        {expiresIn: "8h"}
    );
    
    return res.status(201).json({
      token,
      usuario: result.rows[0],
    });
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor." });
  }

};


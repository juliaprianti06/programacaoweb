import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./database/connection";
import authRoutes from "./routes/authRota";
import continenteRoutes from "./routes/continenteRota";
import paisRoutes from "./routes/paisRota";
import cidadeRoutes from "./routes/cidadeRota";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/continentes", continenteRoutes);
app.use("/paises", paisRoutes);
app.use("/cidades", cidadeRoutes);
app.get("/", (req, res) => {
  res.send("API funcionando");
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
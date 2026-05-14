import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import limiter from "./src/middlewares/limiter.js"

//Rutas
import recuperarContraEstudiante from "../Controller/recuperarContraEstudiante.js";
import recuperarContraMaestro from "../Controller/RecuperarContraMaestros.js";
import especialidadesController from "../Controller/EspecialidadesController.js";
import estudianteController from "../Controller/EstudianteController.js";
import LoginEstudiante from "../Controller/LoginEstudiante.js";
import loginMaestro from "../Controller/LoginMaestros.js";
import logoutController from "../Controller/logout.js";
import maestroController from "../Controller/maestroContoller.js";
import MateriasController from "../Controller/MateriasController.js";
import matriculaController from "../Controller/MatriculaController.js";
import registrarEstudiante from "../Controller/RegistrarEstudiante.js";
import registrarMaestro from "../Controller/RegistrarMaestro.js";


const app = express ();

app.use (cors ({
    origin: [ 
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    credentials: true
}));

app.use (cookieParser());

app.use (limiter);

app.use (express.json())


//Endporints
app.use("/api/recuperarContraseñaEstudiante ",limiter,recuperarContraEstudiante)
app.use("/api/recuperarContraseñaMaestro ",limiter,recuperarContraMaestro)
app.use("/api/especialidadesController ",limiter,especialidadesController)
app.use("/api/estudianteController ",limiter,estudianteController)
app.use("/api/LoginEstudiante ",limiter,LoginEstudiante)
app.use("/api/loginMaestro ",limiter,loginMaestro)
app.use("/api/logoutController ",limiter,logoutController)
app.use("/api/maestroController ",limiter,maestroController)
app.use("/api/MateriasController ",limiter,MateriasController)
app.use("/api/matriculaController ",limiter,matriculaController)
app.use("/api/registrarEstudiante ",limiter,registrarEstudiante)
app.use("/api/registrarMaestro ",limiter,registrarMaestro)


export default app;

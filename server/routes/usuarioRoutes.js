const express = require("express")
const router = express.Router()


const usuarioControllers = require("../controllers/usuarioControllers.js")

router.post("/login", usuarioControllers.login)

router.get("/cadastrar", (req,res) => {
    res.render("usuarios/cadastrar");
})


router.post("/cadastrar", usuarioControllers.criar)
router.get("/editar/:id", usuarioControllers.renderizarEditar)
router.post("/editar/:id", usuarioControllers.editar)
router.get("/listar", usuarioControllers.listar)
router.get("/", usuarioControllers.listar)

router.post("/deletar/:id", usuarioControllers.deletar)

module.exports = router
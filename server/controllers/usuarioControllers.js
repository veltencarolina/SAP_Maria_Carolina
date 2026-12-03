const usuarioModels = require("../models/usuarioModels.js")

module.exports = {
     
    login : async (req,res) => {
        try {
            
            const { email, senha} = req.body
            const usuarioLogado = await usuarioModels.login(email, senha)
            if(!usuarioLogado){
                return res.render("erro", { erro, mensagem: "dados inválidos"})
            }

            req.session.usuario = usuarioLogado

            req.session.save( (erro) => {
                
                if(erro){
                    return res.render("erro", { erro, mensagem: "Erro ao criar sessão"})
                }

               
                return res.redirect("/usuarios")
            })
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", {erro, mensagem: "Erro ao logar "} )
        }
    },
    
    criar: async (req, res) =>{
        try{
            const { cpf, nome, email, senha, telefone, endereco} = req.body
            await usuarioModels.criarUsuario(cpf, nome, email, senha, telefone, endereco)

            res.redirect("/usuarios")
        }
        catch(erro){
            console.log(erro)
            res.render("erro", {erro, mensagem: "Erro ao criar o usuário"} )
        }
    },

    listar: async (req,res) => {
        try{
            const listaUsuarios = await usuarioModels.listarUsuarios()
            res.render('usuarios/listar', { listaUsuarios })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao listar os usuários"})
        }
    },
    
    atualizar: (req, res) =>{
        usuarioModels.atualizarUsuario()
        res.send("ATUALIZEI  USUÁRIO")          
    },

    deletar: async (req, res) => {
         try {
            
            const idDaUrl = req.params.id
            await usuarioModels.deletarUsuario(idDaUrl)
            res.redirect("/usuarios")
         } 
         catch (erro) {
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao deletar o usuário"})
         }
    },
    
    renderizarEditar: async (req,res) => {
        try{
       
        const idDaUrl = req.params.id 
        const usuarioEditado = await usuarioModels.buscarPorId(idDaUrl)
        res.render("usuarios/editar", { usuarioEditado })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao buscar o usuário"})    
        }
    },
    editar: async (req,res) => {
        try{
       
        const idDaUrl = req.params.id
        const { nome, email, senha, perfil } = req.body
        await usuarioModels.atualizarUsuario(idDaUrl, cpf, nome, email, senha, telefone, endereco)

        res.redirect("/usuarios")    
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao editar o usuário"}) 
        }
    }
}
import { generarToken } from '../utils/jwt.js';

export const accesoUser = (req, res) => {
    const {nome, email} = req.body;
    console.log(nome, email);

    let condicionUsuarioCorrecto = req.body.nome == 'kike' && req.body.email == 'kike@kike.com';

    let datoEnviadoCondicionUsuarioCorrecto = {}
    
    let datoEnviadoEnErro = {resposta:"faltan campos o usuario no registrado"}


    if(condicionUsuarioCorrecto){

        const tokenUsuario = generarToken(req.body.nome,req.body.email)
        console.log("tokenUSer ",tokenUsuario)
        datoEnviadoCondicionUsuarioCorrecto.resposta = "acesso autorizado";
        datoEnviadoCondicionUsuarioCorrecto.tokenUsuario = tokenUsuario
                   
        res.send(datoEnviadoCondicionUsuarioCorrecto);
    }else{
        res.send(datoEnviadoEnErro); 
    }
     
}
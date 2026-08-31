#### PRÁCTICA 3 - RESTFUL

// Cada vez que trabajemos con node, debemos de iniciar el proyecto con:
// * npm init -y -> con esto estamos creando "package.json" -> esto es el acta de nacimiento de cualquier proyecto node
// * npm install -D typescript ts-node nodemon @types/node @types/express @types/cors
// ** -D -> Se usa para indicar que estas dependencias se usaran solamente en la versión de desarrollo, en producción se omitirán 
// ** ts-node -> Traduce y ejecuta el código typescript al lenguaje del entorno
// ** nodemon -> Se encarga en actualizar automáticamente el servidor respecto a cambios en los archivos
// * @types/node @types/express @types/cors

// Fase 1 - Colocar las bibliotecas necesarias
import { Request, Response } from 'express';
import { crypto } from crypto;

export const cryptoController{
    // i. masCaracteres
    masCaracteres(req:Request, res:Response) => {
        try {
            const { cadena1, cadena2 } = req.body;
            if (typeof cadena1 !== 'string' || typeof cadena2 !== 'string'){
                return res.status(400).json({ estado:"error", error: "Parámetros inválidos. Se esperan cadena1 y cadena2" })
            }
        const resultado = cadena1.length >= cadena2.length ? cadena1:cadena2;
        res.json({ estado: "exito", resultado})
        }
        catch(error) {
            res.status(500).json({ estado:"error", error: "Error interno del servidor" })
        }
    }
    // ii. menosCaracteres
    menosCaracteres(req:Request, res:Response) => {
        try {
            const { cadena1, cadena2 } = req.body;
            if(typeof cadena1 !== 'string' || typeof cadena2 !== 'string'){
                return res.status(400).json({ estado: "error", error: "Parámetros inválidos. Se esperan cadena1 y cadena2"})
            }
            const resultado = cadena1.length <= cadena2.length ? cadena1:cadena2;
            res.json({ estado: "exito", resultado });    
            }
        }
        catch(error){
            res.status(500).json({ estado:"error", error: "Error interno" });
        }
    }

    // iii. numCaracteres
    numCaracteres(req: Request, res: Response) => {
        const palabra = req.body;
        try { 
            if(typeof(palabra) !== 'string') return res.status(500).json({ estado: "error", error: "Parámetro inválido. Se espera una palabra." })
            res.json({ estado: "exito", caracteresTotales: palabra.length });
        }
        catch(error){
            json.status(500).json({ estado: "error", error: "Error interno" });
        }
    }

    // iv. palindromo
    palindromo(req: Request, res: Response) => {
        const {palabra1, palabra2} = req.body;
        try{    
            if(typeof(palabra1) !== 'string' || typeof(palabra2) !== 'string'){
                return res.status(500).json({ estado: "error", error: "Parámetros inválidos. Se esperan cadenas" });
            }
            for(int i = 0; i < palabra.length; i++){
                palabra1[i] = palabra2[palabra1.length-i]
            }
            const palindromo = palabra1 == palabra2 ? true:false;
        }
        catch(error) { 
            res.status(500).json({ estado: "error", error: "Error interno" });    
        }
    }

    // v. concat
    concat(req: Request, res: Response) => {
        const { cadena1, cadena2 } = req.body;
        try {
            if(typeof(cadena1 !== 'string' || typeof(cadena1 !== 'string'))){
                return res.error(500).json({ estado: "error", error: "Parámetros inválidos. Se esperan cadenas" });
            }
            res.json({ estado: "exito", cadena1, cadena2, concatenacion: "'${cadena1}${cadena2}'" });
            
        }
        catch(error) {
            res.error(500).json({ estato: "error", error: "Error interno" });
        }
    }

    // vi. applaySha256
    applaySha256(req: Request, res: Response) => {
        const { palabra, palabraEncriptada } = req.body;
        try {
            if(typeof(palabra) !== 'string'){
                return res.error(500).json({ estado: "error", error: "Parámetro inválido"});
            }
            res.json({ estado: "exito", palabra, palabraEncriptada = crypto.createHash('sha256'.update(palabra).digest('hex')) });
        }
        catch(error) { 
            res.status(500).json({ estado: "error", error: "Error interno"});
        }
    }

    // vii. verifySha256 
    verifySha256(req: Request, res: Response) => {
        try{

        }
        catch(error){
            res.status(500).json({ estado: "error", error: "Error interno" });
        }
    }
};













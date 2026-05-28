// Crie uma classe que possua dois métodos:
//  um para realizar pagamento e outro
//  para consultar o último pagamento

export default class pagamento {
    #pagamentos // Propriedade Privada

    //Pagamentos serão armazenados como objetos Javascript dentro de uma lista de pagamentos

    constructor(){ //Primeiro método a ser executado quando usar a classe
        this.#pagamentos = [];
    }
    // Cada pagamento terá as propriedades: Código de Barras, Empresa e Valor. 
    realizar(codigoBarras, empresa, valor){ // Método
        this.#pagamentos.push({
            codigoBarras: codigoBarras,
            empresa: empresa,
            valor: valor,

            //Quando um pagamento for realizado e o valor for maior que 100.00, 
            // o pagamento também terá a propriedade categoria como 'cara', 
            // caso contrário, a propriedade categoria ficará como 'padrão'
            categoria: valor > 100.00 ? 'cara' : 'padrão'
        });
        }

        consultar(){ //Método
            return this.#pagamentos.at(-1);
        }
}
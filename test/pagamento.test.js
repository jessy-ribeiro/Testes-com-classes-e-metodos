import Pagamento from "../src/pagamento.js";
import assert from 'node:assert';

describe('classe que possua dois métodos, realizar pagamento e consultar o último pagamento', () => {
    it('Validar que o último pagamento é adicionado na lista', function(){
    //Arrange
    const pagamento = new Pagamento();

    //Act
    pagamento.realizar('0987-7656-3480', 'Marte', 99.00,);
    pagamento.realizar('0987-7656-3475', 'Samar', 156.87);
    const resultado = pagamento.consultar();

    //console
    console.log(resultado);

    //Assert
    assert.equal(resultado.codigoBarras, '0987-7656-3475');
    assert.equal(resultado.empresa, 'Samar');
    assert.equal(resultado.valor, 156.87);
    assert.equal(resultado.categoria, resultado.valor > 100.00 ? 'cara' : 'padrão');

        });
    });

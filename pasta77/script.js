$(document).ready(function () {
    $('#verificar').on('click' , function () {

    let dia = Number($('#dia').val())
  
    switch (dia) {
        case 1: 
             resultado = "segunda"
            
            break;
          
            case 2:
                resultado = "terça"
                break;

                case 3:
                    resultado = "quarta"
                    break;

                    case 4 :
                        resultado = "quinta"
                        break;

                        case 5: 
                        resultado = "sexta"
                        break;

                        case 6:
                            resultado = "sabado"
                            break;

                            case 7:                               
                                resultado = "domingo"
                                break

    
        default:
            resultado = "dia invalido"
            break;
    }
    
    $('#resultado').text(resultado)



    });

});
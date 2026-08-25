$(document).ready(function () {

    $('#verificar').on('click', function () {

        let opcao = Number($('#opcao').val());

        switch (opcao) {

            case 1:
                resultado = "Água 💧"                
                break;
             
             case 2:
                
             resultado = "Refrigerante 🥤"
             break;

             case 3:
                resultado = "Suco 🧃"
                break;

                case 4:
                    resultado = "Café ☕"
                    break;
        
            default:
                resultado = "Opção inválida"
                break;
        }
        $('#resultado').text(resultado)
    });

});
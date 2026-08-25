$(document).ready(function () {
    $('#verificar').on('click', function (){
        let nota = Number($('#nota').val())
         
        let frequencia = Number($('#frequencia').val())

        let trabalho = Number($('#trabalho').val())


        if ( nota   > 10 || nota < 0){

            $('#resultado').text('nota inválida')

        }
        else if ( nota >= 9 && trabalho >= 9 && frequencia >= 90 ){

            $('#resultado').text('Aprovado com excelência')
        

        }

        else if (  nota >= 7 && trabalho >= 7 && frequencia >= 75 ) {

            $('#resultado').text('aprovado')

        } 

        else if ( frequencia < 75 ) {

            $('#resultado').text('reprovado por falta')
        }

        else if (  nota >= 5 && trabalho >= 5 && frequencia >=75 ) 
            
            {

            $('#resultado').text('recuperação')

        }

         else {

            $('#resultado').text('qualquer outro caso')

         }
             
        

    })
})
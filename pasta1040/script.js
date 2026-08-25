$(document).ready(function () {
    $('#sacar').on('click', function(){

        let valor = Number($('#valor').val())

        if( valor <= 0 ){
            $('#resultado').text('Digite um valor válido')
        }    
        
        else{
               if( valor % 10 !== 0 ){
                $('#resultado').text('O valor precisa ser múltiplo de 10')
            }
            else{
            let notas100 = Math.floor( valor / 100 )

            let resto = (valor % 100 )

            let notas50 = Math.floor( resto / 50 )

            resto = ( resto % 50)

            let notas10 = Math.floor( resto / 10 )

            resto = ( resto % 10)

             $('#resultado').html(
             'nota de 100:' + notas100 + '<br>' +  'nota de 50:' + notas50 +'<br>' +  'nota de 10:' +  notas10
        )

          }
        }
     





    })
})
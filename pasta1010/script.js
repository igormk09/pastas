$(document).ready(function () {
    $('#sacar').on('click' , function(){

        let nota = Number($('#valor').val())

        if ( nota <= 0 ) {
            $('#resultado').text('numero invalido')
            
        }

        else if ( nota % 10 !== 0 ){
            $('#resultado').text('numero invalido')
        }

        else{
            let notas100 = Math.floor( nota / 100 )

            let resto =  ( nota % 100 )

            let notas50 = Math.floor ( resto / 50 )

            resto = ( resto % 50 )

            let notas20 = Math.floor( resto / 20 )

            resto = ( resto % 20 )

            let notas10 = Math.floor( resto / 10 )

            resto = ( resto % 10 )

            $('#resultado').html( 'nota de 100:' + notas100 + '<br>' + 'nota de 50:' + notas50 + '<br>' + 'nota de 20:' + notas20 + '<br>' + 'nota de 10:' + notas10

            )
        }



    })
    
})
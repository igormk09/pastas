$(document).ready(function () {
    $('#calcular').on('click', function(){

        let numero = Number($('#numero').val())
  
        if(numero <= 0) {
            $('#resultado').text('numero invalido')
        }
        else {
            $('#resultado').text('')
        for (let tabuada = 1; tabuada <= 10 ; tabuada++ ){

        console.log( `--- TABUADA DO ${tabuada} --- ` );
        
        console.log(`${numero} x ${tabuada} = ${numero * tabuada}`)

        $('#resultado').append(`${numero} x ${tabuada} = ${numero * tabuada}<br>`)
      }
        }


    });
    
})
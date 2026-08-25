$(document).ready(function () {
    $('#verificar').on('click' , function() {

        let Numero = Number($('#numero').val())

        let contador = 1;

        if ( Numero >= 1 && Numero <= 100 ) {

             while ( contador <= Numero ) {
            console.log(contador);    
            $('#resultado').append(contador + '<br>')
            contador++;
            
        
            
        }
          
            
        }

        else {
            $('#resultado').text('numero invalido')
        }
    })
    
})
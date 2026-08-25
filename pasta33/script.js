$(document).ready(function () {
    $('#verificar').on('click' , function() {
       
        let numero = Number($('#numero').val());

        if( numero  %  3 === 0 && numero  %  5 === 0 ) {

         $('#resultado').text('FizzBuzz')

        }

        else if ( numero % 5 === 0 ){

          
            $('#resultado').text('Buzz')

        }

       else if ( numero % 3 === 0 ){

        $('#resultado').text('Fizz')

       }

    else {

        $('#resultado').text('Número comum')

    }







    })
    
})
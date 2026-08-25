$(document).ready(function () {
    $('#sacar').on('click', function() {

        let valor = Number($('#valor').val())
        
        if ( valor <= 0 ) {


            if( valor % 10 !==0 ){
                $('#resultado').text('Digite um valor múltiplo de 10')
                
            }
           else{
            if (valor <= 100 ){
                 $('#resultado').text('saque pequeno')
            }

            else if ( valor <= 500 ){
                 $('#resultado').text('saque medio')
            }
            else{
                 $('#resultado').text('saque grande')
            }

           }
            
        }
        else {
             $('#resultado').text('numero invalido')
        }

     
        


    })
})
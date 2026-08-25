$(document).ready(function () {
    $('#sacar').on('click' , function (){

           let valor = Number($('#valor').val())
           
           if ( valor <= 0 ) {
            $('#resultado').text('numero invalido')
            
           }
           else if (valor % 10 !== 0){
            $('#resultado').text('numero invalido')
           }
           else{

           let notas100 = Math.floor( valor / 100 )

            let resto = (valor % 100)
            
            let notas50 = Math.floor( resto / 50 )
           
             resto = ( resto % 50)


             let notas20 = Math.floor( resto / 20)

             resto = (resto % 20)

             let notas10 = Math.floor( resto / 10 )

             resto = ( resto % 10 )
    

            $('#resultado').html(
              'notas de 100:' + notas100 + '<br>' + 'notas de 50:' + notas50 + '<br>' + 'notas de 20:' + notas20 + '<br>' + 'notas de 10:' + notas10
            )
           }
        
          
    
    
    
    
    });
    
});
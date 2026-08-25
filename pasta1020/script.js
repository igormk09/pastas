$(document).ready(function () {
   $('#calcular').on('click',  function() {
          let compra = Number($('#compra').val())

          let pagamento = Number($('#pagamento').val())

          let  troco = pagamento - compra

          if ( pagamento <= 0 ) {
            $('#resultado').text('Dinheiro insuficiente')
          }

          else if ( pagamento % 10 !== 0 ){
            $('#resultado').text('Pagamento exato')
          }

          else{
            let notas100 = Math.floor( troco / 100 )

            let resto = ( troco % 100)

            let notas50 =  Math.floor ( resto / 50 )

            resto = ( resto % 50 )

            let notas20 = Math.floor ( resto / 20 )

            resto = ( resto % 20)

            let notas10 = Math.floor ( resto / 10 )

            resto = ( resto % 10 )

            let notas5 = Math.floor ( resto / 5 )

            resto = ( resto % 5 )

            $('#resultado').html(
                'nota de 100:'+ notas100  + '<br>' + 'nota de 50:' + notas50 + '<br>' + 'nota de 20:' + notas20 + '<br>' + 'nota de 10:' +  notas10 + '<br>' + 'nota de 5:' + notas5
            )
          }



   })
    
})
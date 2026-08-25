$(document).ready(function () {
    $('#verificar').on('click' , function()  {

     let idade = $('#idade').val()


     if ( idade < 12) {

        $('#resultado').text('crianças')
     }
     else if ( idade >= 12 && idade <= 17){

        $('#resultado').text('adolescente')

     }
     else if( idade >= 18 && idade <= 59 ){

       $('#resultado').text('adulto')

     }
     else if ( idade >= 60 && idade <= 100){
         $('#resultado').text('idoso')

     }
     else {

        $('#resultado').text('imortal')
     }





    })

})
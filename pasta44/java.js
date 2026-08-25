$(document).ready(function () {

    $('#verificar').on('click', function () {

        let temperatura = $('#temperatura').val()

        if (temperatura > 25) {

            $('#resultado').text('Está quente! 🥵')

        } else if (temperatura >= 15) {

            $('#resultado').text('Temperatura agradável! 🙂')

        } else {

            $('#resultado').text('Está frio! 🥶')

        }

    });

});
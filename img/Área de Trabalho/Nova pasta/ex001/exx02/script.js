
function verificar () {
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.querySelector('div#res')

    if (fano.value.length == 0 || Number(fano.value) > ano || Number(fano.value) <= 0) {
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if (fsex[0].checked) {
            genero = 'Homem'

            if (idade < 10) {
                img.setAttribute('src', 'foto-bebe-m.jpg')
            } else if (idade < 50) {
                img.setAttribute('src', 'foto-adulto-m.jpg')
            } else {
                img.setAttribute('src', 'foto-idoso-m.jpg')
            }

        } else if (fsex[1].checked) {
            genero = 'Mulher'

            if (idade < 10) {
                img.setAttribute('src', 'foto-bebe-f.jpg')
            } else if (idade < 50) {
                img.setAttribute('src', 'foto-adulta-f.jpg')
            } else {
                img.setAttribute('src', 'foto-idosa-f.jpg')
            }
        }

        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        res.appendChild(img)
    }
}


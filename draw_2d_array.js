let textarea = document.createElement(`textarea`)
textarea.id = `rtb`
textarea.style.height = `400px`
textarea.style.width = `400px`
document.body.appendChild(textarea)

function draw_2d_array(array){

    let vtr = `[`
    for ( let i = 0; i < array.length; i++ ) {
        vtr += `\n    [ `
        for ( let j = 0; j < array[i].length; j++ ) {
            if ( j ) vtr += `, `
            vtr += array[i][j].toFixed(3)

        }   
        vtr += ` ], ` 
    }
    return vtr + `\n];`

}

//textarea.value = draw_2d_array(array)
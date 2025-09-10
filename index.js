const colorSelected = document.getElementById('foreground')
const btn = document.getElementById('btn')
const colorsPalette = document.getElementById('palette')

let target = ''
let hexColors = []


colorSelected.addEventListener('change', function(e){
    e.preventDefault()
    target = e.target.value.slice(1).toUpperCase() 
})

btn.addEventListener('click', function(e){
    e.preventDefault()

    const mode = document.getElementById('mode').options.selectedIndex
    const modeTxt = document.getElementById('mode').options[mode].text

    const url = `https://www.thecolorapi.com/scheme?count=5&hex=${target}&mode=${modeTxt}`
    render(url)
})

let static = 'https://www.thecolorapi.com/scheme?count=5&hex=E66465&mode=monochrome'
render(static)

function render(url){
    fetch(url).then(res => res.json())
                .then(data => { 
                                hexColors = data.colors.map(c => c.hex.value)
                                colorsPalette.innerHTML = ''
                                for(let c of hexColors){
                                    colorsPalette.innerHTML += `
                                                            <div class="container">
                                                                <div class="color" data-hex="${c}" style="background-color: ${c}"></div>
                                                                <p>${c}</p>
                                                            </div>`
                                }
                        })
}

//copy
colorsPalette.addEventListener('click', function(e) {
    const colorDiv = e.target.closest('.color');
    if (colorDiv) {
        const hex = colorDiv.dataset.hex; 
        navigator.clipboard.writeText(hex)
            .then(() => {
                alert(`${hex} copied.`);
            })
    }
});
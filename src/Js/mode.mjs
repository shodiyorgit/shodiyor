const body = document.querySelector('body')
const mode = document.querySelector('.header__dark-mode')
const modelocal = localStorage.getItem('mode') ? localStorage.getItem('mode') : null
if(modelocal){
    body.classList.add('dark-mode')
    
}
mode.addEventListener('click', ()=>{
body.classList.toggle('dark-mode')
modelocal ? localStorage.setItem('mode', '') : localStorage.setItem('mode', 'dark')
})

const searchEl = document.querySelector('.search')
searchEl.search.addEventListener("input", () => {
    const searchValue = searchEl.search.value.toLowerCase()
    const cardsItem = document.querySelectorAll('.cards__item')
    const cardsTitle =document.querySelectorAll('.cards__title')
   
    cardsTitle.forEach((title, i) =>{
        if(title.textContent.toLowerCase().includes(searchValue)){
            cardsItem[i].style.display ='block'
        }else{
            cardsItem[i].style.display ='none'
        }
    })
} ) 

const searchSelect = document.querySelectorAll('.search__select-list li')
const searchSpan =document.querySelector('search__select span')
import { createCountires } from "./updateUI.mjs"
import request from "./request.mjs"
searchSelect.forEach((li) =>{
   
li.addEventListener('click', () =>{ 
    //  searchSpan.textContent = li.textContent
    
    let filterAPI 
   if(li.textContent == 'all'){
    filterAPI = 'https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,subregion,languages,currencies,borders'
   }else{
    filterAPI = `https://restcountries.com/v3.1/region/${li.textContent}`
   }
   request(filterAPI).then((data) =>{
    createCountires(data)
   }).catch((err) =>{
    alert(err.message)
   })
})
})
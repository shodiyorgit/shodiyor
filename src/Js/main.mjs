import '../css/main.css'
import request from './request.mjs'
import { createCountires } from './updateUI.mjs'
import './filter.mjs'
import './mode.mjs'
const API = 'https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,subregion,languages,currencies,borders,area'
request(API).then((data) => {
    createCountires(data)
}).catch((err)=>{
   alert(err.message)
})

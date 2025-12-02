import '../css/main.css'
import './mode.mjs'

import request from './request.mjs'
import { createCountyInfo } from './updateUI.mjs'

const queryString = window.location.search
const urlParams = new URLSearchParams(queryString)

const country = urlParams.get('country')
const countryAPI = `https://restcountries.com/v3.1/${country}`
request(countryAPI).then((data) => {
    createCountyInfo(data[0])
}).catch((err)=>{
   alert(err)
})
const cardsEl = document.querySelector('.cards')
export const createCountires = (countries) =>{
 
   cardsEl.innerHTML = ''
    countries.forEach((country) => {
        
        const commonName = country.name.common 
        const population = country.population
        const region = country.region
        const capital = country.capital ? country.capital[0] : "No capital"
        const flag = country.flags.svg
         
        const li = document.createElement('li')
        li.classList.add('cards__item')
         
        li.innerHTML = `
         <a href="./about.html?country=name/${commonName}">
<img src="${flag}" alt="${commonName}s-flag" width="267" height="160">
<div class="cards__item-inner">
<h3 class="cards__title">${commonName}</h3>
<p class="population">Population: <span>${population}</span></p>
<p class="region">Region: <span>${region}</span></p>
<p class="capital">Capital: <span>${capital}</span></p>
</div>
</a>
        ` 
        cardsEl.appendChild(li)
    });
}

const countryInfo = document.querySelector('.country-info')
export const createCountyInfo = (country) =>{
    console.log(country)
    const nativeName = Object.values(country.name.nativeName)[0].official
     const currencies = Object.values(country.currencies)[0].name
     const languages = Object.values(country.languages)
    countryInfo.innerHTML = `
    <img
            class="country-info__img"
            src="${country.flags.svg}"
            alt="${country.name.common}-flag"
            width="560"
            height="400"
          />
          <div class="country-info__content">
            <h2>${country.name.common}</h2>
            <ul class="country-info__list">
              <li class="country-info__item">
                <p class="name">
                  Native Name:
                  <span> ${nativeName}</span>
                </p>
                <p class="population">
                  Population:
                  <span>${country.population}</span>
                </p>
                <p class="region">
                  Region:
                  <span>${country.region}</span>
                </p>
                <p class="sub-region">
                  Sub Region:
                  <span>${country.subregion}</span>
                </p>
                <p class="capital">
                  Capital:
                  <span>${country.capital}</span>
                </p>
              </li>
              <li class="country-info__item">
                <p class="name">
                  Top Level Domain:
                  <span>${country.tld[0]}</span>
                </p>
                <p class="population">
                  Currencies:
                  <span> ${ currencies}</span>
                </p>
                <p class="region">
                  Languages:
                  <span>${languages}</span>
                </p>
              </li>
            </ul>

            <div class="country-info__borders">
              <h3>Border Countries:</h3>
                 ${country.borders ? country.borders.map((border) =>{
                return `
                <a href="./about.html?country=alpha/${border}">${border}</a>
                `
             }) : 'no - borders'}
             
            </div>
    `
}
















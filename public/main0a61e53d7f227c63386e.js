/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Js/filter.mjs":
/*!***************************!*\
  !*** ./src/Js/filter.mjs ***!
  \***************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _updateUI_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./updateUI.mjs */ \"./src/Js/updateUI.mjs\");\n/* harmony import */ var _request_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./request.mjs */ \"./src/Js/request.mjs\");\nconst searchEl = document.querySelector('.search')\r\nsearchEl.search.addEventListener(\"input\", () => {\r\n    const searchValue = searchEl.search.value.toLowerCase()\r\n    const cardsItem = document.querySelectorAll('.cards__item')\r\n    const cardsTitle =document.querySelectorAll('.cards__title')\r\n    cardsTitle.forEach((title, i) =>{\r\n        if(title.textContent.toLowerCase().includes(searchValue)){\r\n            cardsItem[i].style.display ='block'\r\n        }else{\r\n            cardsItem[i].style.display ='none'\r\n        }\r\n    })\r\n} )\r\nconst searchSelect = document.querySelectorAll('.search__select-list li')\r\nconst searchSpan =document.querySelector('search__select span')\r\n;\r\n\r\nsearchSelect.forEach((li) =>{\r\n   \r\nli.addEventListener('click', () =>{ \r\n    //  searchSpan.textContent = li.textContent\r\n    \r\n    let filterAPI \r\n   if(li.textContent == 'all'){\r\n    filterAPI = 'https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,subregion,languages,currencies,borders'\r\n   }else{\r\n    filterAPI = `https://restcountries.com/v3.1/region/${li.textContent}`\r\n   }\r\n   (0,_request_mjs__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(filterAPI).then((data) =>{\r\n    (0,_updateUI_mjs__WEBPACK_IMPORTED_MODULE_0__.createCountires)(data)\r\n   }).catch((err) =>{\r\n    alert(err.message)\r\n   })\r\n})\r\n})\n\n//# sourceURL=webpack://project-countries/./src/Js/filter.mjs?\n}");

/***/ }),

/***/ "./src/Js/loader.mjs":
/*!***************************!*\
  !*** ./src/Js/loader.mjs ***!
  \***************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst loaderEl = document.querySelector('.loader')\r\nconst loaderToggle = (info) =>{\r\n    if(info){\r\n        loaderEl.classList.remove('hidden')\r\n    } else{\r\n        loaderEl.classList.add('hidden')\r\n    }\r\n}\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loaderToggle);\n\n//# sourceURL=webpack://project-countries/./src/Js/loader.mjs?\n}");

/***/ }),

/***/ "./src/Js/main.mjs":
/*!*************************!*\
  !*** ./src/Js/main.mjs ***!
  \*************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _css_main_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../css/main.css */ \"./src/css/main.css\");\n/* harmony import */ var _request_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./request.mjs */ \"./src/Js/request.mjs\");\n/* harmony import */ var _updateUI_mjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./updateUI.mjs */ \"./src/Js/updateUI.mjs\");\n/* harmony import */ var _filter_mjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./filter.mjs */ \"./src/Js/filter.mjs\");\n/* harmony import */ var _mode_mjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./mode.mjs */ \"./src/Js/mode.mjs\");\n\r\n\r\n\r\n\r\n\r\nconst API = 'https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,subregion,languages,currencies,borders,area'\r\n;(0,_request_mjs__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(API).then((data) => {\r\n    ;(0,_updateUI_mjs__WEBPACK_IMPORTED_MODULE_2__.createCountires)(data)\r\n}).catch((err)=>{\r\n   alert(err.message)\r\n})\r\n\n\n//# sourceURL=webpack://project-countries/./src/Js/main.mjs?\n}");

/***/ }),

/***/ "./src/Js/mode.mjs":
/*!*************************!*\
  !*** ./src/Js/mode.mjs ***!
  \*************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\nconst body = document.querySelector('body')\r\nconst mode = document.querySelector('.header__dark-mode')\r\nconst modelocal = localStorage.getItem('mode') ? localStorage.getItem('mode') : null\r\nif(modelocal){\r\n    body.classList.add('dark-mode')\r\n    \r\n}\r\nmode.addEventListener('click', ()=>{\r\nbody.classList.toggle('dark-mode')\r\nmodelocal ? localStorage.setItem('mode', '') : localStorage.setItem('mode', 'dark')\r\n})\r\n\n\n//# sourceURL=webpack://project-countries/./src/Js/mode.mjs?\n}");

/***/ }),

/***/ "./src/Js/request.mjs":
/*!****************************!*\
  !*** ./src/Js/request.mjs ***!
  \****************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _loader_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./loader.mjs */ \"./src/Js/loader.mjs\");\n\r\nconst request = async (resource) =>{\r\n   (0,_loader_mjs__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(true)\r\n const req = await fetch(resource)\r\nif(!req.ok){\r\n    (0,_loader_mjs__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(false)\r\n    throw new Error(\"something wnet wrong :(\")\r\n}\r\n\r\n const data = await req.json()\r\n ;(0,_loader_mjs__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(false)\r\n return data\r\n\r\n}\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (request);\n\n//# sourceURL=webpack://project-countries/./src/Js/request.mjs?\n}");

/***/ }),

/***/ "./src/Js/updateUI.mjs":
/*!*****************************!*\
  !*** ./src/Js/updateUI.mjs ***!
  \*****************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   createCountires: () => (/* binding */ createCountires),\n/* harmony export */   createCountyInfo: () => (/* binding */ createCountyInfo)\n/* harmony export */ });\nconst cardsEl = document.querySelector('.cards')\r\nconst createCountires = (countries) =>{\r\n \r\n   cardsEl.innerHTML = ''\r\n    countries.forEach((country) => {\r\n        \r\n        const commonName = country.name.common \r\n        const population = country.population\r\n        const region = country.region\r\n        const capital = country.capital ? country.capital[0] : \"No capital\"\r\n        const flag = country.flags.svg\r\n         \r\n        const li = document.createElement('li')\r\n        li.classList.add('cards__item')\r\n         \r\n        li.innerHTML = `\r\n         <a href=\"./about.html?country=${commonName}\">\r\n<img src=\"${flag}\" alt=\"${commonName}s-flag\" width=\"267\" height=\"160\">\r\n<div class=\"cards__item-inner\">\r\n<h3 class=\"cards__title\">${commonName}</h3>\r\n<p class=\"population\">Population: <span>${population}</span></p>\r\n<p class=\"region\">Region: <span>${region}</span></p>\r\n<p class=\"capital\">Capital: <span>${capital}</span></p>\r\n</div>\r\n</a>\r\n        `\r\n        cardsEl.appendChild(li)\r\n    });\r\n}\r\n\r\n\r\nconst createCountyInfo = (country) =>{\r\n    console.log(country)\r\n}\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://project-countries/./src/Js/updateUI.mjs?\n}");

/***/ }),

/***/ "./src/css/main.css":
/*!**************************!*\
  !*** ./src/css/main.css ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://project-countries/./src/css/main.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/Js/main.mjs");
/******/ 	
/******/ })()
;
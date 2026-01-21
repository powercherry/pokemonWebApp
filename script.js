const _cardsContainer = document.getElementById("cards_container");
const _displayName = document.getElementById("display_name");
const _displayImage = document.getElementById("display_image");
const _displayType = document.getElementById("display_type");
const _buttonsContainer = document.getElementById("pagination-container");
const _searchBar = document.getElementById("input_bar");
const _prevBtn = document.getElementById("prev_btn");
const _nextBtn = document.getElementById("next_btn");
const _searchBtn = document.getElementById("search_btn");

const PAGE_SIZE = 40;
const VISIBLE_PAGES = 4;

let pageButtonsList = [];
let totalPages = 0;
let currentPage = 0;

async function fetchAllData(currentPage){ 
    try{ 
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${currentPage}`); 
        if(!response.ok){ throw new Error("Could not fetch pokemons");} 
        const data = await response.json();
        return {pokeArr: data.results,count: data.count};
    } 
    catch(error){ 
        console.log(error); 
    } 
}

async function fetchPokemonData(pokemon) {
    const res = await fetch(pokemon.url);
    if (!res.ok) throw new Error("Error fetching pokemon");

    const data = await res.json();

    return {
        name: data.name,
        sprite: data.sprites.front_default,
        types: data.types
    };
}


async function fetchName(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!response.ok) throw new Error("Could not fetch pokemon");
    return await response.json();
}


_nextBtn.addEventListener('click',async()=>{
    if(currentPage<totalPages-1){
        currentPage ++;
        fetchAndRender();
        visiblePages();
    }
});
_prevBtn.addEventListener('click',async()=>{
    if(currentPage!=0){
        currentPage --;
        fetchAndRender();
        visiblePages();
    }
});

_searchBtn.addEventListener("click",async()=>{
    try{
        let pokemon = await fetchName(_searchBar.value.trim().toLowerCase());
        if (!pokemon) return;
        renderDisplay(pokemon.name,pokemon.sprites.front_default,pokemon.types)
    }
    catch(error){
        renderDisplayError();
    }
})

async function renderElements(pokemons){
    const arrPokeObjects = await Promise.all(pokemons.map(item=>fetchPokemonData(item)));
    _cardsContainer.innerHTML="";
    arrPokeObjects.forEach(pokemon=>{
        const newCard=document.createElement('div'); newCard.classList.add('card');
        newCard.textContent =pokemon.name;

        const spriteImg = document.createElement('img');
        spriteImg.src=pokemon.sprite;

        newCard.addEventListener("click",()=>{renderDisplay(pokemon.name,pokemon.sprite,pokemon.types)})

        _cardsContainer.appendChild(newCard);
        newCard.appendChild(spriteImg);
    })
}

function renderDisplay(name,sprite,types){
    _displayType.textContent = '';
    _displayName.textContent = name;
    _displayImage.src = sprite;
    const displayType = types[0].type.name;
    colorChange(displayType);
    types.forEach(item =>{
        const newLi = document.createElement('li');
        let pokeType = item.type.name;
        newLi.textContent = pokeType;
        _displayType.appendChild(newLi);
    })

    const spriteImg = document.createElement('img');
    spriteImg.src=sprite;
}

function renderDisplayError(){
    _displayName.textContent = "Pokemon not found";
    colorChange("error");
    _displayType.innerHTML="";
    _displayImage.src="https://upload.wikimedia.org/wikipedia/commons/3/3b/MissingNo.svg";
}

function colorChange(type){
    const _hero = document.getElementById("hero_section");

    _hero.className = "base";
    switch(type){
        case "fairy":
            _hero.classList.add('fairy');
            break;
        case "water":
            _hero.classList.add('water');
            break;
        case "grass":
            _hero.classList.add('grass');
            break;
        case "fire":
            _hero.classList.add('fire');
            break;
        case "electric":
            _hero.classList.add('electric');
            break;
        case "ice":
            _hero.classList.add('ice');
            break;
        case "fighting":
            _hero.classList.add('fighting');
            break;
        case "poison":
            _hero.classList.add('poison');
            break;
        case "ground":
            _hero.classList.add('ground');
            break;
        case "flying":
            _hero.classList.add('flying');
            break;
        case "psychic":
            _hero.classList.add('psychic');
            break;
        case "bug":
            _hero.classList.add('bug');
            break;
        case "rock":
            _hero.classList.add('rock');
            break;
        case "ghost":
            _hero.classList.add('ghost');
            break;
        case "dark":
            _hero.classList.add('dark');
            break;
        case "dragon":
            _hero.classList.add('dragon');
            break;
        case "steel":
            _hero.classList.add('steel');
            break;
        case "normal":
            _hero.classList.add('normal');
            break;
        case "error":
            _hero.classList.add('error');
            break;
    }
}

function pagination (){
    _buttonsContainer.innerHTML = "";
    pageButtonsList = [];

    for(let i = 0;i<totalPages;i++){
        const newBtn = document.createElement("button"); newBtn.className='pageButtons';
        newBtn.innerText = i+1;
        newBtn.value = i;
        newBtn.addEventListener("click",async()=>{
            currentPage = Number(newBtn.value);
            fetchAndRender();
            visiblePages();
        })
        pageButtonsList.push(newBtn);
    }
    visiblePages();
}

function updateActivePageButton() {
    pageButtonsList.forEach((btn, index) => {
        btn.classList.toggle("active", index === currentPage);
    });
}

async function fetchAndRender() {
    let data = await fetchAllData(currentPage*PAGE_SIZE);
    renderElements(data.pokeArr);
}

function visiblePages() {
    const total = pageButtonsList.length;

    let start = currentPage - Math.floor(VISIBLE_PAGES / 2);
    if (start < 0) start = 0;

    let end = start + VISIBLE_PAGES;
    if (end > total) {
        end = total;
        start = Math.max(0, end - VISIBLE_PAGES);
    }
    updateActivePageButton();
    _buttonsContainer.innerHTML = "";
    pageButtonsList.slice(start, end).forEach(btn => _buttonsContainer.appendChild(btn));
}


async function init() {
    let data = await fetchAllData(currentPage);
    totalPages = Math.ceil(data.count / PAGE_SIZE);
    renderElements(data.pokeArr);
    pagination();
}

init();
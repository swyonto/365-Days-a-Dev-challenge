const cards=[
{img:"https://images.unsplash.com/photo-1523170335684-f036a568e558?w=400&h=500&fit=crop", name:"Rolex Submariner", dial:"rounded",price:9000},
{img:"https://images.unsplash.com/photo-1506084868230-bb8a9fb9cc89?w=400&h=500&fit=crop", name:"Omega Seamaster", dial:"rounded",price:6500},
{img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop", name:"Tag Heuer Carrera", dial:"rounded",price:5500},
{img:"https://images.unsplash.com/photo-1509941943102-18c04266eb91?w=400&h=500&fit=crop", name:"Seiko Prospex", dial:"rounded",price:2800},
{img:"https://images.unsplash.com/photo-1542296332-2e4473fda310?w=400&h=500&fit=crop", name:"Tudor Black Bay", dial:"rounded",price:4200},
{img:"https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=400&h=500&fit=crop", name:"Citizen Eco-Drive", dial:"rounded",price:1950},
{img:"https://images.unsplash.com/photo-1548681528-6a846cf17537?w=400&h=500&fit=crop", name:"Hamilton Khaki", dial:"rounded",price:2100},
{img:"https://images.unsplash.com/photo-1569495285382-649f00bd084f?w=400&h=500&fit=crop", name:"Tissot PRX", dial:"square",price:2600},
{img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop", name:"Breitling Navitimer", dial:"rounded",price:8200},
{img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop", name:"Patek Philippe Nautilus", dial:"square",price:15000},
{img:"https://images.unsplash.com/photo-1559925393-641a3b8d7e0b?w=400&h=500&fit=crop", name:"Audemars Piguet Royal Oak", dial:"square",price:14500},
{img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop", name:"IWC Pilot", dial:"rounded",price:7800},
{img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop", name:"Longines HydroConquest", dial:"rounded",price:3400},
{img:"https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=500&fit=crop", name:"Oris Aquis", dial:"rounded",price:2900},
{img:"https://images.unsplash.com/photo-1566241142559-40e89e00d596?w=400&h=500&fit=crop", name:"Ball Engineer", dial:"rounded",price:3600},
{img:"https://images.unsplash.com/photo-1523439773649-8f4dbf236047?w=400&h=500&fit=crop", name:"Glycine Combat", dial:"rounded",price:1800},
{img:"https://images.unsplash.com/photo-1617635277911-e7e9c6d8b374?w=400&h=500&fit=crop", name:"Invicta Pro Diver", dial:"rounded",price:1200},
{img:"https://images.unsplash.com/photo-1539874754903-cb0edc2c01ad?w=400&h=500&fit=crop", name:"Bulova Marine Star", dial:"rounded",price:2200},
{img:"https://images.unsplash.com/photo-1519824712712-da183e76eaa0?w=400&h=500&fit=crop", name:"Orient Bambino", dial:"rounded",price:1450},
{img:"https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=500&fit=crop", name:"Timex Weekender", dial:"rounded",price:950}
]

// states and variable

let searchInput = document.querySelector(".searchInput");
let cardContainer = document.querySelector(".card-container");

function renderCard(cardData) {
    cardContainer.innerHTML =""

    if(!cardData || cardData.length <= 0  ){
cardContainer.innerText = "no item  found"
return
    }
    cardData.forEach((card,index)=>{
        ;
        cardContainer.innerHTML += `   <div class="card">
              <div class="card-img-container">
                  <img src="${card.img}" alt="House">
              </div>
              <div class="card-content-container">
                  <h1>${card.name}</h1>
                  <p>${card.dial}</p>
                  <div class="btn"><button>$ ${card.price}</button></div>
              </div>
          </div>
      </div>
      `
    })
}


renderCard(cards)

const debounce = (fn, delay = 1000) => {
    let timer = null;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    }
}

const debouncedRender = debounce(renderCard, 500);

searchInput.addEventListener("input", (e) => {
   console.log(e.target.value);
   filterCards = cards.filter((card)=>{
    return card.name.toLowerCase().includes(e.target.value.toLowerCase())
   })
   debouncedRender(filterCards);

})

// Price sorting
const lowToHigh = document.getElementById("lowToHigh");
const highToLow = document.getElementById("hightToLow");

// Dial filtering
const roundDial = document.getElementById("roundDial");
const squareDial = document.getElementById("squareDial");

function applyFiltersAndSort() {
    let filtered = cards;

    
    // Apply dial filter
    const selectedDials = [];
    if (roundDial.checked) selectedDials.push("rounded");
    if (squareDial.checked) selectedDials.push("square");
    
    if (selectedDials.length > 0) {
        filtered = filtered.filter((card) =>
            selectedDials.includes(card.dial)
        );
    }

    // Apply price sorting
    if (lowToHigh.checked) {
        filtered.sort((a, b) => a.price - b.price);
    } else if (highToLow.checked) {
        filtered.sort((a, b) => b.price - a.price);
    }

    debouncedRender(filtered);
}

// Event listeners for sorting and filtering
lowToHigh.addEventListener("change", applyFiltersAndSort);
highToLow.addEventListener("change", applyFiltersAndSort);
roundDial.addEventListener("change", applyFiltersAndSort);
squareDial.addEventListener("change", applyFiltersAndSort);



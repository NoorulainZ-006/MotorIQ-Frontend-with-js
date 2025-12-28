// Car Database - Centralized data for all cars
const carsDatabase = {
  "porsche-911": {
    name: "Porsche 911",
    image: "images/porsche.jpg",
    description:
      "Iconic German sports car with legendary performance and timeless design. The Porsche 911 combines everyday usability with track-ready performance.",
    specs: {
      Engine: "3.0L Twin-Turbo Flat-6",
      Power: "379-640 hp",
      Mileage: "8-10 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD / AWD",
      "Top Speed": "~300 km/h",
    },
    price: "$120,000 - $200,000",
    efficiency: "8.5 km/l",
    estimatedCost: "$120,000",
  },
  "lamborghini-aventador": {
    name: "Lamborghini Aventador",
    image: "images/lamborghini.jpg",
    description:
      "Italian supercar with aggressive styling and massive V12 power. The Aventador delivers an unmatched driving experience with extreme performance.",
    specs: {
      Engine: "6.5L V12",
      Power: "730-770 hp",
      Mileage: "5-6 km/L",
      Fuel: "Petrol",
      Drivetrain: "AWD",
      "Top Speed": "~350 km/h",
    },
    price: "$400,000 - $500,000",
    efficiency: "5 km/l",
    estimatedCost: "$400,000",
  },
  "bmw-m4": {
    name: "BMW M4",
    image: "images/bmw.jpg",
    description:
      "High-performance luxury coupe with precision handling. The M4 combines BMW's legendary driving dynamics with modern technology and comfort.",
    specs: {
      Engine: "3.0L Twin-Turbo I6",
      Power: "473-503 hp",
      Mileage: "8-10 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD / AWD",
      "Top Speed": "~290 km/h",
    },
    price: "$75,000 - $85,000",
    efficiency: "9 km/l",
    estimatedCost: "$75,000",
  },
  "audi-r8": {
    name: "Audi R8",
    image: "images/audi.jpg",
    description:
      "German supercar with naturally aspirated V10 engine. The R8 offers supercar performance with Audi's renowned build quality and everyday usability.",
    specs: {
      Engine: "5.2L V10",
      Power: "562-602 hp",
      Mileage: "6-8 km/L",
      Fuel: "Petrol",
      Drivetrain: "AWD",
      "Top Speed": "~330 km/h",
    },
    price: "$170,000 - $210,000",
    efficiency: "7 km/l",
    estimatedCost: "$170,000",
  },
  "mercedes-amg-gt": {
    name: "Mercedes AMG GT",
    image: "images/mercedes.png",
    description:
      "Luxury sports car with handcrafted AMG engine. The AMG GT delivers breathtaking performance with sophisticated German engineering.",
    specs: {
      Engine: "4.0L Twin-Turbo V8",
      Power: "523-720 hp",
      Mileage: "7-9 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD / AWD",
      "Top Speed": "~315 km/h",
    },
    price: "$140,000 - $200,000",
    efficiency: "8 km/l",
    estimatedCost: "$140,000",
  },
  "ford-mustang": {
    name: "Ford Mustang",
    image: "images/mustang.png",
    description:
      "Classic American muscle car with powerful V8 engine and iconic styling. The Mustang combines raw power with affordable performance.",
    specs: {
      Engine: "5.0L V8",
      Power: "486-500 hp",
      Mileage: "6-9 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~250 km/h",
    },
    price: "$55,000 - $75,000",
    efficiency: "8 km/l",
    estimatedCost: "$55,000",
  },
  "chevrolet-corvette": {
    name: "Chevrolet Corvette",
    image: "images/corvette.png",
    description:
      "Mid-engine American supercar with exceptional value. The C8 Corvette offers exotic car performance at a fraction of the price.",
    specs: {
      Engine: "6.2L V8",
      Power: "490-670 hp",
      Mileage: "8-10 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~310 km/h",
    },
    price: "$65,000 - $110,000",
    efficiency: "9 km/l",
    estimatedCost: "$65,000",
  },
  "toyota-supra": {
    name: "Toyota Supra",
    image: "images/supra.png",
    description:
      "Modern interpretation of the legendary Japanese sports car. The new Supra delivers thrilling performance with BMW-sourced engineering.",
    specs: {
      Engine: "3.0L Turbo I6",
      Power: "382 hp",
      Mileage: "10-12 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~250 km/h",
    },
    price: "$45,000 - $55,000",
    efficiency: "11 km/l",
    estimatedCost: "$45,000",
  },
  "nissan-gt-r": {
    name: "Nissan GT-R",
    image: "images/gtr.png",
    description:
      "Japanese supercar killer with twin-turbo V6 and advanced AWD. The GT-R offers incredible performance and cutting-edge technology.",
    specs: {
      Engine: "3.8L Twin-Turbo V6",
      Power: "565-600 hp",
      Mileage: "7-9 km/L",
      Fuel: "Petrol",
      Drivetrain: "AWD",
      "Top Speed": "~315 km/h",
    },
    price: "$110,000 - $130,000",
    efficiency: "7.5 km/l",
    estimatedCost: "$110,000",
  },
  "aston-martin-db11": {
    name: "Aston Martin DB11",
    image: "images/aston.png",
    description:
      "British grand tourer with elegant styling and V12 power. The DB11 combines luxury, performance, and timeless design.",
    specs: {
      Engine: "4.0L Twin-Turbo V8 / 5.2L V12",
      Power: "528-630 hp",
      Mileage: "7-9 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~320 km/h",
    },
    price: "$200,000 - $250,000",
    efficiency: "8 km/l",
    estimatedCost: "$200,000",
  },

  // Add more cars as needed
  "bugatti-veyron": {
    name: "Bugatti Veyron",
    image: "images/veyron.png",
    description:
      "The car that redefined speed and luxury. The Veyron was the world’s first true hypercar.",
    specs: {
      Engine: "8.0L Quad-Turbo W16",
      Power: "1001 hp",
      Mileage: "4-5 km/L",
      Fuel: "Petrol",
      Drivetrain: "AWD",
      "Top Speed": "~407 km/h",
    },
    price: "$1,500,000+",
    efficiency: "4.5 km/l",
    estimatedCost: "$1,500,000",
  },

  "bugatti-mistral": {
    name: "Bugatti Mistral",
    image: "images/mistral.png",
    description:
      "The final W16-powered Bugatti roadster. Exclusivity meets extreme performance.",
    specs: {
      Engine: "8.0L Quad-Turbo W16",
      Power: "1600 hp",
      Mileage: "4 km/L",
      Fuel: "Petrol",
      Drivetrain: "AWD",
      "Top Speed": "~420 km/h",
    },
    price: "$5,000,000+",
    efficiency: "4 km/l",
    estimatedCost: "$5,000,000",
  },

  "koenigsegg-agera-rs": {
    name: "Koenigsegg Agera RS",
    image: "images/agera.png",
    description:
      "World record-breaking hypercar focused on extreme lightweight engineering.",
    specs: {
      Engine: "5.0L Twin-Turbo V8",
      Power: "1160 hp",
      Mileage: "4-5 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~447 km/h",
    },
    price: "$2,500,000+",
    efficiency: "4.5 km/l",
    estimatedCost: "$2,500,000",
  },

  "pagani-zonda": {
    name: "Pagani Zonda",
    image: "images/zonda.png",
    description:
      "A timeless hypercar masterpiece with naturally aspirated AMG V12 sound.",
    specs: {
      Engine: "7.3L V12",
      Power: "547-760 hp",
      Mileage: "5 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~350 km/h",
    },
    price: "$2,000,000+",
    efficiency: "5 km/l",
    estimatedCost: "$2,000,000",
  },

  "pagani-utopia": {
    name: "Pagani Utopia",
    image: "images/utopia.png",
    description:
      "Modern hypercar with analog soul. A tribute to pure driving emotion.",
    specs: {
      Engine: "6.0L Twin-Turbo V12",
      Power: "864 hp",
      Mileage: "6 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~370 km/h",
    },
    price: "$2,200,000+",
    efficiency: "6 km/l",
    estimatedCost: "$2,200,000",
  },

  "ferrari-laferrari": {
    name: "Ferrari LaFerrari",
    image: "images/laferrari.png",
    description:
      "Ferrari’s first hybrid hypercar combining F1 technology with raw V12 power.",
    specs: {
      Engine: "6.3L V12 Hybrid",
      Power: "950 hp",
      Mileage: "7 km/L",
      Fuel: "Hybrid",
      Drivetrain: "RWD",
      "Top Speed": "~350 km/h",
    },
    price: "$3,000,000+",
    efficiency: "7 km/l",
    estimatedCost: "$3,000,000",
  },

  "mclaren-p1": {
    name: "McLaren P1",
    image: "images/p1.png",
    description:
      "Track-focused hybrid hypercar built around carbon fiber technology.",
    specs: {
      Engine: "3.8L Twin-Turbo V8 Hybrid",
      Power: "903 hp",
      Mileage: "8 km/L",
      Fuel: "Hybrid",
      Drivetrain: "RWD",
      "Top Speed": "~350 km/h",
    },
    price: "$1,800,000+",
    efficiency: "8 km/l",
    estimatedCost: "$1,800,000",
  },

  "porsche-918-spyder": {
    name: "Porsche 918 Spyder",
    image: "images/918.png",
    description:
      "Hybrid hypercar blending electric efficiency with insane performance.",
    specs: {
      Engine: "4.6L V8 Hybrid",
      Power: "887 hp",
      Mileage: "12 km/L",
      Fuel: "Hybrid",
      Drivetrain: "AWD",
      "Top Speed": "~345 km/h",
    },
    price: "$1,500,000+",
    efficiency: "12 km/l",
    estimatedCost: "$1,500,000",
  },

  "aston-martin-valkyrie": {
    name: "Aston Martin Valkyrie",
    image: "images/valkyrie.png",
    description: "Formula 1-inspired hypercar designed with Red Bull Racing.",
    specs: {
      Engine: "6.5L V12 Hybrid",
      Power: "1160 hp",
      Mileage: "4-5 km/L",
      Fuel: "Hybrid",
      Drivetrain: "RWD",
      "Top Speed": "~400 km/h",
    },
    price: "$3,200,000+",
    efficiency: "4.5 km/l",
    estimatedCost: "$3,200,000",
  },

  "mercedes-amg-one": {
    name: "Mercedes AMG One",
    image: "images/amg-one.png",
    description: "Street-legal Formula 1 car powered by actual F1 technology.",
    specs: {
      Engine: "1.6L V6 Hybrid (F1-derived)",
      Power: "1063 hp",
      Mileage: "6 km/L",
      Fuel: "Hybrid",
      Drivetrain: "AWD",
      "Top Speed": "~352 km/h",
    },
    price: "$2,700,000+",
    efficiency: "6 km/l",
    estimatedCost: "$2,700,000",
  },

  "rolls-royce-phantom": {
    name: "Rolls Royce Phantom",
    image: "images/phantom.png",
    description:
      "The ultimate luxury sedan, built for absolute comfort and prestige.",
    specs: {
      Engine: "6.75L Twin-Turbo V12",
      Power: "563 hp",
      Mileage: "5 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~250 km/h",
    },
    price: "$460,000+",
    efficiency: "5 km/l",
    estimatedCost: "$460,000",
  },

  "rolls-royce-boat-tail": {
    name: "Rolls Royce Boat Tail",
    image: "images/boat-tail.png",
    description:
      "One of the most expensive cars ever built. Ultra-exclusive coachbuilt luxury.",
    specs: {
      Engine: "6.75L V12",
      Power: "563 hp",
      Mileage: "5 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~250 km/h",
    },
    price: "$28,000,000+",
    efficiency: "5 km/l",
    estimatedCost: "$28,000,000",
  },

  "lamborghini-sian": {
    name: "Lamborghini Sián",
    image: "images/sian.png",
    description: "Lamborghini’s first hybrid hypercar with futuristic styling.",
    specs: {
      Engine: "6.5L V12 Hybrid",
      Power: "819 hp",
      Mileage: "6 km/L",
      Fuel: "Hybrid",
      Drivetrain: "AWD",
      "Top Speed": "~350 km/h",
    },
    price: "$3,600,000+",
    efficiency: "6 km/l",
    estimatedCost: "$3,600,000",
  },

  "ferrari-enzo": {
    name: "Ferrari Enzo",
    image: "images/enzo.png",
    description:
      "Classic Ferrari hypercar inspired directly by Formula 1 technology.",
    specs: {
      Engine: "6.0L V12",
      Power: "651 hp",
      Mileage: "5 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~355 km/h",
    },
    price: "$3,000,000+",
    efficiency: "5 km/l",
    estimatedCost: "$3,000,000",
  },

  "mclaren-f1": {
    name: "McLaren F1",
    image: "images/f1.png",
    description:
      "The greatest naturally aspirated supercar ever made. A true automotive legend.",
    specs: {
      Engine: "6.1L V12",
      Power: "627 hp",
      Mileage: "6 km/L",
      Fuel: "Petrol",
      Drivetrain: "RWD",
      "Top Speed": "~386 km/h",
    },
    price: "$20,000,000+",
    efficiency: "6 km/l",
    estimatedCost: "$20,000,000",
  } 
};

// Function to render all cars on the page
function renderCars() {
  const carsGrid = document.getElementById("carsGrid")
  if (!carsGrid) return

  carsGrid.innerHTML = ""

  Object.keys(carsDatabase).forEach((carId) => {
    const car = carsDatabase[carId]
    const carCard = document.createElement("div")
    carCard.className = "car-card"
    carCard.onclick = () => openCarModal(carId)

    carCard.innerHTML = `
      <img src="${car.image}" alt="${car.name}">
      <div class="card-body">
        <h4>${car.name}</h4>
        <div class="meta">
          <span>${car.efficiency}</span>
          <span>•</span>
          <span>${car.estimatedCost}</span>
        </div>
      </div>
    `

    carsGrid.appendChild(carCard)
  })
}

// Function to open car detail modal
function openCarModal(carId) {
  const car = carsDatabase[carId]
  if (!car) return

  const modal = document.getElementById("carModal")
  const modalCarName = document.getElementById("modalCarName")
  const modalCarImage = document.getElementById("modalCarImage")
  const modalCarDescription = document.getElementById("modalCarDescription")
  const modalCarSpecs = document.getElementById("modalCarSpecs")
  const modalCarPrice = document.getElementById("modalCarPrice")

  modalCarName.textContent = car.name
  modalCarImage.src = car.image
  modalCarImage.alt = car.name
  modalCarDescription.textContent = car.description
  modalCarPrice.textContent = car.price

  // Render specs
  modalCarSpecs.innerHTML = ""
  Object.keys(car.specs).forEach((specKey) => {
    const specDiv = document.createElement("div")
    specDiv.className = "spec"
    specDiv.innerHTML = `
      <strong>${specKey}</strong>
      <div>${car.specs[specKey]}</div>
    `
    modalCarSpecs.appendChild(specDiv)
  })

  modal.classList.add("active")
  document.body.style.overflow = "hidden"

  // Update URL without page reload
  const newUrl = `${window.location.pathname}?car=${carId}`
  window.history.pushState({ carId }, "", newUrl)
}

// Function to close car detail modal
function closeCarModal() {
  const modal = document.getElementById("carModal")
  modal.classList.remove("active")
  document.body.style.overflow = "auto"

  // Remove query parameter from URL
  const newUrl = window.location.pathname
  window.history.pushState({}, "", newUrl)
}

// Close modal when clicking outside
document.addEventListener("click", (event) => {
  const modal = document.getElementById("carModal")
  if (event.target === modal) {
    closeCarModal()
  }
})

// Check URL on page load for direct car links
window.addEventListener("DOMContentLoaded", () => {
  renderCars()

  const urlParams = new URLSearchParams(window.location.search)
  const carId = urlParams.get("car")

  if (carId && carsDatabase[carId]) {
    openCarModal(carId)
  }
})

// Handle browser back/forward buttons
window.addEventListener("popstate", (event) => {
  if (event.state && event.state.carId) {
    openCarModal(event.state.carId)
  } else {
    closeCarModal()
  }
})

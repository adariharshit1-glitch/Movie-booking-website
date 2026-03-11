const movieData = {
    anime1: ["Your Name", "Anime", 180],
    anime2: ["Mugen Train", "Anime", 200],
    anime3: ["Suzume", "Anime", 190],
    hollywood1: ["Interstellar", "Hollywood", 250],
    hollywood2: ["Inception", "Hollywood", 230],
    hollywood3: ["Avatar", "Hollywood", 240],
    bollywood1: ["3 Idiots", "Bollywood", 180],
    bollywood2: ["Dangal", "Bollywood", 170],
    bollywood3: ["Jawan", "Bollywood", 200]
}

const home = document.querySelector(".homeSection")
const seatPage = document.querySelector(".seatSection")
const grid = document.querySelector(".seatGrid")
const backBtn = document.querySelector(".backBtn")

const movieLine = document.querySelector(".movieLine")
const seatLine = document.querySelector(".seatLine")
const rateLine = document.querySelector(".rateLine")
const totalLine = document.querySelector(".totalLine")
const confirmBox = document.querySelector(".confirmBox")
const finalAmount = document.querySelector(".finalAmount")

let currentMovie = null
let chosen = []//array to store chosen seats

document.querySelectorAll(".movieCard").forEach(card => {
    card.onclick = () => {
        currentMovie = card.dataset.key
        home.classList.add("hide")
        seatPage.classList.remove("hide")
        loadMovie()
        buildSeats()
    }
})

function loadMovie() {
    const m = movieData[currentMovie]
    movieLine.innerText = "Movie: " + m[0] + " (" + m[1] + ")"
    rateLine.innerText = "Price per seat: ₹" + m[2]
}

function buildSeats() {
    grid.innerHTML = ""
    chosen = []
    const rows = ["A", "B", "C", "D", "E"]
    rows.forEach(r => {
        for (let i = 1; i <= 8; i++) {
            const seat = document.createElement("div")
            seat.className = "seatBox"
            const label = r + i
            seat.onclick = () => {
                seat.classList.toggle("active")
                if (seat.classList.contains("active")) chosen.push(label)
                else chosen = chosen.filter(x => x !== label)
                updateTotal()
            }
            grid.appendChild(seat)
        }
    })
    updateTotal()
}

function updateTotal() {
    seatLine.innerText = chosen.length ? "Selected Seats: " + chosen.join(", ") : "Selected Seats: none"
    totalLine.innerText = "Total: ₹" + (chosen.length * movieData[currentMovie][2])
}

document.addEventListener("keydown", e => {
    if (e.key === "Enter" && chosen.length) {
        confirmBox.classList.remove("hide")
        finalAmount.innerText = "Amount: ₹" + (chosen.length * movieData[currentMovie][2])
    }
})

backBtn.onclick = () => {
    seatPage.classList.add("hide")
    home.classList.remove("hide")
    confirmBox.classList.add("hide")
}

const audio = document.getElementById("bgAudio")
const audioBtn = document.getElementById("audioBtn")

audioBtn.onclick = () => {
    if (audio.paused) {
        audio.play()
        audioBtn.innerText = "🔊"
    } else {
        audio.pause()
        audioBtn.innerText = "🔇"
    }
}


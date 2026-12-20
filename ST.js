let icon = document.getElementById("icon")
let mainTalkDiv = document.querySelector(".talk_to_me")
let row1 = document.querySelector(".row1")
let row2 = document.querySelector(".row2")
let row3 = document.querySelector(".row3")
let quoteDiv = document.getElementById("div_random_quote")
let quoteBtn = document.getElementById("random_quote_btn")
let lastQuoteIndex
let changeModeBtn = document.getElementById("change_mode")
let spores = document.querySelector(".spores")
let gallery = document.querySelector(".gallery")
let nextImg = document.getElementById("next_img")
let prevImg = document.getElementById("prev_img")
let lightBox = document.getElementById("light_box")
let closeBtn = document.getElementById("close")
let lightboxImg = document.getElementById("lightbox_img")
let quotesDiv = document.querySelector(".quote_div")
let menuBtn = document.querySelector(".menu_btn")
let menuContainer = document.querySelector(".menu_container")
let player = document.querySelector(".player")
let playerCloseBtn = document.querySelector(".player_close")
let audio = document.querySelector(".audio")
let repeatBtn = document.querySelector(".repeat")
let preBtn = document.querySelector(".pre_btn")
let playBtn = document.querySelector(".play_btn")
let stopBtn = document.querySelector(".stop_btn")
let nextBtn = document.querySelector(".next_btn")
let shuffleBtn = document.querySelector(".shuffle")
let soundDiv = document.querySelector(".sound_div")
let input = document.querySelector(".input")
let currentTimeP = document.querySelector(".currentTime")
let fullTimeP = document.querySelector(".fullTime")
let musicTexts = document.querySelector(".musicTexts")
let musicCover = document.querySelector(".musicCover")
let musicNameText = musicTexts.querySelector(".q_text")
let musicSingerNameText = musicTexts.querySelector(".q_who")

// events & funcs
let playBtnEvent
let createIndex

// help
let musicIndex
let stopTime
let selectedMusicCover
let selectedMusicName
let selectedMusicSingerName
let selectedMusic
let isShuffle
let isNext
let isPre
let isRepeat
let isPlayBtnClicked
let reset
let selectedMusicImgCard
let stopBtnEvent



let yellowLamps = "AEMTX"
let redLamps = "CGJNOQVYZ"
let blueLamps = "BDHIKPRUW"
let greenLamps = "FLS"

let yellow = "#ffd60a"
let red = "#e63946"
let blue = "#3a86ff"
let green = "#2dc653"

let update

let fixedQuotes = [
    {text: "FRIENDS DON’T LIE", who: "-ELEVEL-", season: "S1", img: "images/el_S1.jpg"},
    {text: "Nobody normal ever accomplished anything meaningful in this world.", who: "-Jonathan Byers-", season: "S1", img: "images/jonathan_S1.jpg"},
    {text: "The hurt is good. It means you’re out of that cave.", who: "-Jim Hopper-", season: "S3", img: "images/hopper_S3.jpg"},
    {text: "I was looking for answers in somebody else, but... I had all the answers.", who: "-Robin Buckley-", season: "S4", img: "images/robin_S4.jpg"},
    {text: "There's more to life than stupid boys, you know.", who: "-Max Mayfield-", season: "S3", img: "images/max_S3_1.jpg"},
]


let randomQuotes = [
    {text: "Mornings are for coffee and contemplation.", who: "-Jim Hopper-", season: "S1" },
    {text: "I don’t care if anyone believes me!", who: "-Joyce Byers-", season: "S1" },
    {text: "We never would’ve upset you if we knew you had superpowers.", who: "-Dustin Henderson-", season: "S1" },
    {text: "FRIENDS DON’T LIE", who: "-ELEVEN-", season: "S1"},
    {text: "Nobody normal ever accomplished anything meaningful in this world.", who : "-Jonathan Byers-", season: "S1"},
    {text: "The hurt is good. It means you’re out of that cave.", who: "-Jim Hopper-", season: "S3"}
]

let images = [
    "images/STp1.jpg",
    "images/STp2.jpg",
    "images/STp12.jpg",
    "images/STp4.jpg",
    "images/STp5.jpg",
    "images/STp11.jpg",
    "images/STp3.jpg",
    "images/STp13.jpg",
    "images/STp14.jpg",
    "images/STp15.jpg",
]

let music = [
    {musicAddress: "media/STm1.m4a", name: "Running Up That Hill", singerName: "Kate Bush", coverAddress: "images/cover15.jpg"},
    {musicAddress: "media/STm4.mp3", name: "Never Ending Story", singerName: "Gaten Mazarazzo", coverAddress: "images/cover23.jpg"},
    {musicAddress: "media/STm2.m4a", name: "Where Have You Been", singerName: "Rihanna", coverAddress: "images/cover21.jpg"},
    {musicAddress: "media/STm5.mp3", name: "Should I Stay Or Should I Go", singerName: "The Clash", coverAddress: "images/cover24.jpg"},

]

let total = images.length
let current = 2
let currentOffset

window.addEventListener("load", () => icon.style.display = "none")


// quote_box
fixedQuotes.forEach((quote) => {
    // create elements

    let quoteDiv = document.createElement("div")
    let textP = document.createElement("p")
    let nameP = document.createElement("p")
    let seasonP = document.createElement("p")

    // set attribute
    quoteDiv.setAttribute("class", "quote_box")
    textP.setAttribute("class", "q_text")
    nameP.setAttribute("class", "q_who")
    seasonP.setAttribute("class", "q_who")

    // innerHTML
    textP.innerHTML = quote["text"]
    nameP.innerHTML = quote["who"]
    seasonP.innerHTML = quote["season"]

    // styles
    quoteDiv.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.70), rgba(0, 0, 0, 0.70)),
    url(${quote["img"]})`
    quoteDiv.style.backgroundSize = "cover"
    quoteDiv.style.backgroundPosition = "center"
    quoteDiv.style.backgroundRepeat = "no-repeat"

    // append
    quoteDiv.appendChild(textP)
    quoteDiv.appendChild(nameP)
    quoteDiv.appendChild(seasonP)

    quotesDiv.appendChild(quoteDiv)
})






// gallery ============

// create imgs

let imgs = images.map(src => {
    let newImg = document.createElement("img")
    newImg.src = src
    newImg.dataset.srcAddress = src
    gallery.appendChild(newImg)

    // set event
    newImg.addEventListener("click", (event) => {

        if (event.currentTarget.className == "center_img"){
            lightboxImg.src = event.currentTarget.dataset.srcAddress
            lightBox.classList.add("active")
        }
        else{
            current = event.currentTarget.dataset.index
            update()
        }
    })
    // همه اون کارایی که بالا گفته شده رو روی تمام اعضای لیست ایمیجز انجام بده
    // بعدش بیا المنت های ساخته شده رو داخل این لیست قرار بده
    return newImg
})


update = function() {
    imgs.forEach((img, i) => {
        let offset = (i - current + total) % total //فاصله تا وسط

        img.className = "" // اول کلاسشون رو بگیر که دیده نشن
        img.dataset.index = ""

        if (offset == 0 ){
            currentOffset = current
            img.dataset.index = i
            img.className = "center_img"
        }
        else if (offset == 1){
            img.dataset.index = i
            img.className = "right_img"
        }
        else if (offset == 2){
            img.dataset.index = i
            img.className = "far_right_img"
        }
        else if (offset == total - 1){
            img.dataset.index = i
            img.className = "left_img"
        }
        else if (offset == total - 2){
            img.dataset.index = i
            img.className = "far_left_img"
        }

    })
}

nextImg.addEventListener("click", () => {
    current = (current + 1) % total
    update()
})

prevImg.addEventListener("click", () => {
    current = (current - 1 + total) % total
    update()
})

update()
// ================

lightBox.addEventListener("click", (event) => {
    if (event.target !== lightboxImg)
        lightBox.classList.remove("active")
})


// Joyce Wall ===============
for (let i = 65; i <= 90; i++){
    let lamp = document.createElement("div")
    lamp.classList.add("lamp")
    let str = String.fromCharCode(i)
    let angle = Math.random() * 12 - 5


    let bulb = document.createElement("div")
    let letter = document.createElement("p")


    bulb.classList.add("bulb")
    letter.classList.add("letter")
    letter.innerHTML = str
    letter.style.transform = `rotate(${angle}deg)`


    if (yellowLamps.includes(str)){
        letter.style.setProperty("--color", yellow)
        bulb.style.setProperty("--color", yellow)

    }

    else if (redLamps.includes(str)){
        letter.style.setProperty("--color", red)
        bulb.style.setProperty("--color", red)
    }

    else if (blueLamps.includes(str)){
        letter.style.setProperty("--color", blue)
        bulb.style.setProperty("--color", blue)

    }

    else if (greenLamps.includes(str)){
        letter.style.setProperty("--color", green)
        bulb.style.setProperty("--color", green)

    }


    lamp.appendChild(bulb)
    lamp.appendChild(letter)
    lamp.addEventListener("click", () => lamp.classList.toggle("on"))

    if (i <= 72)
        row1.appendChild(lamp)

    else if (i <= 81)
        row2.appendChild(lamp)


    else if (i >= 82)
        row3.appendChild(lamp)

}
// ===============

// Random Quote =============
quoteBtn.addEventListener("click", () =>{
    quoteDiv.innerHTML = ""
    let index = Math.floor(Math.random() * randomQuotes.length)

    while (index == lastQuoteIndex){
        index = Math.floor(Math.random() * randomQuotes.length)
    }
    
    lastQuoteIndex = index
    let q = randomQuotes[index]
    let randomQuoteText = document.createElement("p")
    let randomQuoteTextName = document.createElement("p")
    let randomQuoteTextSeason = document.createElement("p")

    randomQuoteText.setAttribute("class", "q_text")
    randomQuoteTextName.setAttribute("class", "q_who")
    randomQuoteTextSeason.setAttribute("class", "q_who")

    randomQuoteText.innerHTML = q["text"]
    randomQuoteTextName.innerHTML = q["who"]
    randomQuoteTextSeason.innerHTML = q["season"]

    quoteDiv.appendChild(randomQuoteText)
    quoteDiv.appendChild(randomQuoteTextName)
    quoteDiv.appendChild(randomQuoteTextSeason)
    quoteDiv.style.display = "flex"

})
// ===============


// Change Mode =============
changeModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("upside_down")
    if (changeModeBtn.innerHTML == "UD"){
        changeModeBtn.innerHTML = "ST"
        spores.style.display = "block"

        for (let i = 1; i <= 20; i++){
            let spore = document.createElement("div")
            let sporeTop = Math.floor(Math.random() * 100) + 1
            let sporeLeft = Math.floor(Math.random() * 100) + 1
            let sporePx = Math.floor(Math.random() * 10) + 5
            let sporeDeltaLeft = Math.floor(Math.random() * 100) + 50
            let sporeDeltaTop = Math.floor(Math.random() * 100) + 50
            let sporeBlur = (Math.floor(Math.random() * 5) + 2) / 10
            let sporeDelay = Math.floor(Math.random() * 13) + 8
            let randomChance = Math.floor(Math.random() * 21)

            if (randomChance < 5){
                sporeDeltaLeft = -sporeDeltaLeft
                sporeDeltaTop = -sporeDeltaTop
            }
            else if(randomChance < 10){
                sporeDeltaLeft = -sporeDeltaLeft
            }
            else if (randomChance < 15){
                sporeDeltaTop = -sporeDeltaTop
            }

            spore.classList.add("spore")
            spore.style.setProperty("--px", `${sporePx}px`)
            spore.style.setProperty("--top", `${sporeTop}%`)
            spore.style.setProperty("--left", `${sporeLeft}%`)
            spore.style.setProperty("--deltaTop", `${sporeDeltaTop}px`)
            spore.style.setProperty("--deltaLeft", `${sporeDeltaLeft}px`)
            spore.style.setProperty("--blur", sporeBlur)
            spore.style.setProperty("--delay", `${sporeDelay * -1}s`)

            spores.appendChild(spore)



        }
    }

    else{
        changeModeBtn.innerHTML = "UD"
        spores.innerHTML = ""
        spores.display = "none"
    }

})
// ===============


// menu btn event
menuBtn.addEventListener("click", () => {
    menuContainer.classList.toggle("open")
})

// music player===========
// sound_div
music.forEach((mus, i) => {
    // create elementas
    let musDiv = document.createElement("div")
    let musImg = document.createElement("img")
    let musNameP = document.createElement("p")
    let singerP = document.createElement("p")

    // set class
    musDiv.setAttribute("class", "sound_box")
    musImg.setAttribute("class", "music_img")
    musNameP.setAttribute("class", "mus_info")
    singerP.setAttribute("class", "mus_info")

    // set datasets
    musDiv.dataset.musicAddress = mus["musicAddress"]
    musDiv.dataset.musicIndex = i
    musImg.dataset.musicAddress = mus["musicAddress"]
    musImg.dataset.musicIndex = i
    musNameP.dataset.musicAddress = mus["musicAddress"]
    musNameP.dataset.musicIndex = i
    singerP.dataset.musicAddress = mus["musicAddress"]
    singerP.dataset.musicIndex = i

    // innerHTML & src
    musImg.setAttribute("src", mus["coverAddress"])
    musNameP.innerHTML = mus["name"]
    singerP.innerHTML = mus["singerName"]


    // events
    musDiv.addEventListener("click", (event) => {
        player.style.display = "flex"
        musicIndex = Number(event.currentTarget.dataset.musicIndex)
        playBtnEvent(musicIndex)
    })





    // append
    musDiv.appendChild(musImg)
    musDiv.appendChild(musNameP)
    musDiv.appendChild(singerP)
    soundDiv.appendChild(musDiv)
})


playBtnEvent = function(index){
    reset()
    if (isPlayBtnClicked){
        playBtn.style.display = "none"
        stopBtn.style.display = "block"
        selectedMusicImgCard.style.animation = `glow 0.5s ease-in-out infinite alternate`
        audio.play()
        isPlayBtnClicked = false
    }

    else{
        let card = soundDiv.querySelector(`[data-music-index="${index}"]`)
        selectedMusic = music[index]["musicAddress"]
        selectedMusicCover = music[index]["coverAddress"]
        selectedMusicName = music[index]["name"]
        selectedMusicSingerName = music[index]["singerName"]
        selectedMusicImgCard = card.firstElementChild

        // play audio
        audio.setAttribute("src", selectedMusic)

        // musicShow
        musicCover.setAttribute("src", selectedMusicCover)
        musicNameText.innerHTML = selectedMusicName
        musicSingerNameText.innerHTML = selectedMusicSingerName

        // full time
        // musicInfo
        audio.addEventListener("loadedmetadata", () => {
            let fullTimer = Math.floor(audio.duration)
            let min = 0
            let hour = 0
            let second

            if (fullTimer >= 3600){
                hour = Math.floor(fullTimer / 3600)
                min = Math.floor((fullTimer - (hour * 3600)) / 60)
                second = Math.floor(fullTimer - ((hour * 3600) + (min * 60)))
            }
            else if (fullTimer >= 60){
                min = Math.floor(fullTimer / 60)
                second = Math.floor(fullTimer - (min * 60))
            }
            else{
                second = fullTimer
            }

            let fullTimeStr

            if (hour > 0){
                fullTimeStr = `${hour}:${String(min).padStart(2, "0")}:${String(second).padStart("0")}`
            }
            else if (min > 0){
                fullTimeStr = `${min}:${String(second).padStart(2, "0")}`
            }
            else{
                fullTimeStr = `00:${String(second).padStart(2, "0")}`
            }

            fullTimeP.innerHTML = fullTimeStr
            input.setAttribute("max", audio.duration)
        })    
        

        // current time
        audio.addEventListener("timeupdate", () => {
            let allCurrentTime = audio.currentTime
            let currentSec = 0
            let currentMin = 0
            let currentHour = 0
            let currentStr


            if (Math.floor(allCurrentTime) >= 3600){
                currentHour = Math.floor(Math.floor(allCurrentTime) / 3600)
                currentMin = Math.floor((Math.floor(allCurrentTime) - (currentHour * 3600)) / 60)
                currentSec = Math.floor(Math.floor(allCurrentTime) - ((currentHour * 3600) + (currentMin * 60)))
            }
            else if (Math.floor(allCurrentTime) >= 60){
                currentMin = Math.floor(Math.floor(allCurrentTime) / 60)
                currentSec = Math.floor(Math.floor(allCurrentTime) - (currentMin * 60))
            }
            else{
                currentSec = Math.floor(allCurrentTime)
            }


            if (currentHour > 0){
                currentStr = `${currentHour}:${String(currentMin).padStart(2, "0")}:${String(currentSec).padStart(2, "0")}`
            }
            else if (currentMin > 0){
                currentStr = `${String(currentMin).padStart(2, "0")}:${String(currentSec).padStart(2, "0")}`
            }
            else{
                currentStr = `0:${String(currentSec).padStart(2, "0")}`
            }

            currentTimeP.innerHTML = currentStr
            input.value = audio.currentTime

            if (audio.currentTime == audio.duration && isShuffle && isRepeat == false)
                playBtnEvent(createIndex())
            else if (audio.currentTime == audio.duration && !isShuffle && isRepeat == false){
                isNext = true
                playBtnEvent(createIndex())
            }
        })

        // display
        player.style.display = "flex"
        playBtn.style.display = "none"
        stopBtn.style.display = "block"

        // animation
        selectedMusicImgCard.style.animation = `glow 0.5s ease-in-out infinite alternate`

        // check repeat
        audio.loop = isRepeat

        // play
        audio.play()
        isPlayBtnClicked = false
    }
}


// input event
input.addEventListener("input", () => audio.currentTime = input.value)


// stop event
stopBtnEvent = function() {
    reset()
    playBtn.style.display = "block"
    stopBtn.style.display = "none"
    stopTime = audio.currentTime
    audio.pause()
}

// use stop event
stopBtn.addEventListener("click", stopBtnEvent)


// play btn
playBtn.addEventListener("click", () => {
    isPlayBtnClicked = true
    playBtnEvent(createIndex())
})


// next btn event
nextBtnEvent = function() {
    isNext = true
    playBtnEvent(createIndex())
}


// use next btn event
nextBtn.addEventListener("click", nextBtnEvent)


// pre btn event
preBtnEvent = function() {
    isPre = true
    playBtnEvent(createIndex())
}


// use pre btn event
preBtn.addEventListener("click", preBtnEvent)


// shuffle btn event
shuffleBtnEvent = function() {
    shuffleBtn.classList.toggle("activate")
    if (isShuffle)
        isShuffle = false
    else
        isShuffle = true
}


// use shuffle btn event
shuffleBtn.addEventListener("click", shuffleBtnEvent)


// repeat btn event
repeatBtnEvent = function() {
    if (isRepeat){
        repeatBtn.classList.remove("activate")
        audio.loop = false
        isRepeat = false
    }
    else{
        repeatBtn.classList.add("activate")
        audio.loop = true
        isRepeat = true
    }
}


// use repeat btn event
repeatBtn.addEventListener("click", repeatBtnEvent)


// clisePlayerBtn event
playerCloseBtn.addEventListener("click", () => {
    player.style.display = "none"
    reset()
    audio.pause()
})


// reset func
reset = function(){
    if (selectedMusicImgCard){
        selectedMusicImgCard.style.animation = "none"
        selectedMusicImgCard.style.boxShadow = "0px 0px  30px -10px var(--img_animation_shadow)"
    }
}


// create index func
createIndex = function(){
    if (isShuffle){
        let newIndex
        do{
        newIndex = Math.floor(Math.random() * music.length)
        }while(musicIndex == newIndex)
        
        musicIndex = newIndex
    }
    else if (isNext){
        console.log(musicIndex)
        musicIndex = (musicIndex + 1) % (music.length)
        console.log(music.length)
        console.log(musicIndex + 1)
        console.log((musicIndex + 1) % (music.length))
        console.log(musicIndex)
    }
    else if (isPre)
        musicIndex--
    if (musicIndex < 0)
        musicIndex = music.length - 1

    isNext = false
    isPre = false

    return musicIndex
}

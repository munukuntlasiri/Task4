const days =
document.getElementById("days")

const hours =
document.getElementById("hours")

const minutes =
document.getElementById("minutes")

const seconds =
document.getElementById("seconds")

const eventSelect =
document.getElementById("eventSelect")

const customDate =
document.getElementById("customDate")

const message =
document.getElementById("message")

const pauseBtn =
document.getElementById("pauseBtn")

const resumeBtn =
document.getElementById("resumeBtn")

let timer


function getTargetDate(){

    if(eventSelect.value === "custom"){

        return new Date(customDate.value)
    }

    return new Date(eventSelect.value)
}


function updateTimer(){

    const now =
    new Date()

    const target =
    getTargetDate()

    const difference =
    target - now

    if(difference <= 0){

        clearInterval(timer)

        days.innerText = "00"
        hours.innerText = "00"
        minutes.innerText = "00"
        seconds.innerText = "00"

        document.body.style.background =
        "linear-gradient(135deg,#16a34a,#22c55e)"

        message.innerText =
        "🎉 Event Live!"

        return
    }

    const d =
    Math.floor(
    difference /
    (1000*60*60*24))

    const h =
    Math.floor(
    (difference %
    (1000*60*60*24)) /
    (1000*60*60))

    const m =
    Math.floor(
    (difference %
    (1000*60*60)) /
    (1000*60))

    const s =
    Math.floor(
    (difference %
    (1000*60)) /
    1000)

    days.innerText = d
    hours.innerText = h
    minutes.innerText = m
    seconds.innerText = s
}


/* pause */

pauseBtn.addEventListener(
"click",
function(){

    clearInterval(timer)

    message.innerText =
    "⏸ Timer Paused"
})

/* resume */

resumeBtn.addEventListener(
"click",
function(){

    clearInterval(timer)

    timer =
    setInterval(
    updateTimer,
    1000)

    message.innerText =
    "▶ Timer Running"
})

/* change event */

eventSelect.addEventListener(
"change",
updateTimer)

customDate.addEventListener(
"change",
updateTimer)

/* start */

updateTimer()

timer =
setInterval(
updateTimer,
1000)
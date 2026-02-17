const currentTime = document.querySelector('.para');
const buttonParent = document.querySelector('.btn-container');
const toggle = document.querySelector('#themeToggle')


let seconds = 0;
let minutes = 0;
let hours = 0;
let timerId;

let lightMode = "☀️";
let darkMode = "🌙";

function displayTime (hours, minutes, seconds){
    currentTime.innerText =  `${hours < 10 ? `0${hours}` : hours} : ${minutes < 10 ? `0${minutes}` : minutes} : ${seconds < 10 ? `0${seconds}` : seconds}`;
}

function handleButtonClick(event){
    console.log(event.target.name)
    const button  = event.target.name;
    
    if(button === 'start'){
        timerId = setInterval(() => {
            seconds++;
            if(seconds >59){
                seconds = 0;
                minutes++;
                if(minutes >59){
                    minutes = 0;
                    hours++
                }
            }
            displayTime(hours, minutes, seconds)
        },1000)
    }
    


    if(button === 'stop'){
        clearInterval(timerId)    
    }

    if(button === 'reset'){
        clearInterval(timerId);
        hours = minutes = seconds = 0
        displayTime(hours, minutes, seconds)
    }
    
}

function displayTheme(){
    document.body.classList.toggle('dark');

    // change Icons

    if (document.body.classList.contains('dark')){
        toggle.textContent = lightMode;
    }else{
        toggle.textContent = darkMode
    }
}

toggle.addEventListener('click' , displayTheme)

buttonParent.addEventListener('click', handleButtonClick)
const minutesEl = document.querySelector('#minutes')
const secondsEl = document.querySelector('#seconds')
const btnStart = document.querySelector('.btn-start');
const noBanheiro = document.querySelector('.ban');
const man = document.querySelector('.man');
const btnStop = document.querySelector('.btn-stop');

let interval;
let minutes = 0;
let seconds = 0;
let isPaused = false;

btnStart.addEventListener('click', () => {
    noBanheiro.style.display = 'flex';
    man.style.display = 'none';
    btnStart.style.display = 'none'
    btnStop.style.display = 'flex';
    btnStop.style.background = '#e10000'
    isPaused = false;

    interval = setInterval(() => {

        if(!isPaused){
            seconds += 1

            if(seconds === 60){
                minutes++;
                seconds = 0;
            }

            minutesEl.textContent = formatTime(minutes)
            secondsEl.textContent = formatTime(seconds)

        }

    }, 1000)
})


function formatTime(time){
    return time < 10 ? `0${time}` : time;
}

btnStop.addEventListener('click', () => {
    noBanheiro.style.display = 'none';
    btnStart.style.display = ''
    btnStop.style.display = 'none';
    man.style.display = '';

    isPaused = true;

    clearInterval(interval);
    interval = null;

})

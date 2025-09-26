function Time(){

    let currTime = new Date(),
        hours = currTime.getHours(),
        minutes = currTime.getMinutes(),
        seconds = currTime.getSeconds();

    if(hours<10){
        hours = "0" + hours;
    }
    if(minutes<10){
        minutes = "0" + minutes;
    }
    if(seconds<10){
        seconds = "0" + seconds;
    }

document.getElementById('hours').textContent = hours;
document.getElementById('minutes').textContent = minutes;
document.getElementById('seconds').textContent = seconds;

}

    setInterval(Time, 1000);
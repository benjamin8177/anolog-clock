const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

function setClock() {
    const currentDate = new Date();
    
    // Millisekunlarni sanash (yanada silliq aylanishi uchun)
    const ms = currentDate.getMilliseconds();
    const secondsRatio = (currentDate.getSeconds() + ms / 1000) / 60;
    const minutesRatio = (secondsRatio + currentDate.getMinutes()) / 60;
    const hoursRatio = (minutesRatio + currentDate.getHours()) / 12;

    setRotation(secondHand, secondsRatio);
    setRotation(minuteHand, minutesRatio);
    setRotation(hourHand, hoursRatio);
}

function setRotation(element, rotationRatio) {
    // translate(-50%) markazga asosan joylashtirish uchundir
    element.style.transform = `translateX(-50%) rotate(${rotationRatio * 360}deg)`;
}

// Silliq milarini ko'rsatish
setInterval(setClock, 50);

setClock(); // boshida bitta chqiramiz

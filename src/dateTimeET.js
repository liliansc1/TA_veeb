const formatDate = function(dateFromDb) {
    if (!dateFromDb) return ""; // kui null
    const givenDate = new Date(dateFromDb);
    const monthNamesET = [
        "jaanuar", "veebruar", "märts", "aprill", "mai", "juuni",
        "juuli", "august", "september", "oktoober", "november", "detsember"
    ];
    return givenDate.getDate() + ". " + monthNamesET[givenDate.getMonth()] + " " + givenDate.getFullYear();
};

// Vormindab hetke kuupäeva
const dateNowFormattedET = function() {
    let timeNow = new Date();
    const monthNamesET = [
        "jaanuar", "veebruar", "märts", "aprill", "mai", "juuni",
        "juuli", "august", "september", "oktoober", "november", "detsember"
    ];
    return timeNow.getDate() + ". " + monthNamesET[timeNow.getMonth()] + " " + timeNow.getFullYear();
};

// Vormindab hetke kellaaja kujule hh:mm:ss
const timeNowFormattedET = function() {
    let timeNow = new Date();
    return timeNow.getHours() + ":" + timeNow.getMinutes() + ":" + timeNow.getSeconds();
};

// Tagastab nädala päeva Eesti keeles
const weekDayNowET = function() {
    let timeNow = new Date();
    const weekdayNamesEt = ["pühapäev", "esmaspäev", "teisipäev", "kolmapäev", "neljapäev", "reede", "laupäev"];
    return weekdayNamesEt[timeNow.getDay()];
};

// Tagastab päeva osa (hommik, pärastlõuna jne)
const partOfDay = function() {
    let dayPart = "suvaline aeg"; 
    let hourNow = new Date().getHours();
    if(hourNow <=6){
        dayPart = "varahommik";
    } else if (hourNow < 12){
        dayPart = "hommik";
    } else if (hourNow == 12){
        dayPart = "keskpäev";
    } else if (hourNow < 16){
        dayPart = "pärastlõuna";
    }    
    return dayPart;    
}

// Ekspordime kõik vajalikud funktsioonid
module.exports = {
    fullDate: dateNowFormattedET,
    fullTime: timeNowFormattedET,
    weekDay: weekDayNowET,
    partOfDay: partOfDay,
    formatDate: formatDate
};
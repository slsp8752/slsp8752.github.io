tvImages = [
    "miscast.png",
    "alfred-valley.png",
    "ideas.png",
    "neil.png",
    "pmg.png",
    "noclip.png",
    "suckerpinch.png",
    "todepond.png",
    "worthikids.png",
    "jam2go.png",
    "jerryterry.png",
    "joelhaver.png",
    "kayak.png",
    "nakeyjakey.png",
    "billwurtz.png",
    "bobbyfingers.png",
    "bdg.png",
    "cjx.png",
    "defunctland.png",
    "foldingideas.png",
    "gamey.png",
    "shaq.png"
];
tvLabels = [
    "Miscast",
    "Alfred Valley",
    "Big Ideas: Don't Get Any",
    "Neil Cicierega",
    "People Make Games",
    "/noclip",
    "suckerpinch/tom7",
    "TodePond",
    "Worthikids",
    "Jam2go",
    "JerryTerry",
    "Joel Haver",
    "Kayakasaurus",
    "NakeyJakey",
    "bill wurtz",
    "Bobby Fingers",
    "Brian David Gilbert",
    "CJ The X",
    "Defunctland",
    "Folding Ideas",
    "gameyy builds",
    "Internet Shaquille"
];
tvLinks = [
    "https://www.youtube.com/@Miscast",
    "https://www.youtube.com/@alfredvalley",
    "https://www.youtube.com/watch?v=pmfHHLfbjNQ",
    "https://www.youtube.com/@neilcic",
    "https://www.youtube.com/@PeopleMakeGames",
    "https://www.youtube.com/@NoclipDocs",
    "https://www.youtube.com/@tom7",
    "https://www.youtube.com/playlist?list=PL9uRa69RF-7wastqKWXT4d9F84BAzfVd4",
    "https://www.youtube.com/@Worthikids",
    "https://www.youtube.com/@Jam2go",
    "https://www.youtube.com/watch?v=1WAlkyxz2mU",
    "https://www.youtube.com/@Joel-Haver",
    "https://www.youtube.com/@Kayakasaurus",
    "https://www.youtube.com/@NakeyJakey",
    "https://www.youtube.com/@billwurtz",
    "https://www.youtube.com/@bobbyfingers",
    "https://www.youtube.com/@briandavidgilbert",
    "https://www.youtube.com/@cjthex",
    "https://www.youtube.com/@Defunctland",
    "https://www.youtube.com/@FoldingIdeas",
    "https://www.youtube.com/@gameyybuilds",
    "https://www.youtube.com/@internetshaquille"
];

tvIndex = Math.floor(Math.random() * tvLinks.length);

tv = document.getElementById("tv");
tvImg = document.getElementById("tv-img");
tvLink = document.getElementById("tv-link");
tvLabel = document.getElementById("tv-label");

tvImg.src = `../assets/images/faves/${tvImages[tvIndex]}`;
tvLink.href = tvLinks[tvIndex];
tvLabel.innerText = tvLabels[tvIndex];

pictureImages = [
    "corrodedparadoxz.png",
    "faunwood.png",
    "gus.png"

];
pictureLabels = [
    "Corroded Paradox",
    "Faunwood",
    "Gus Becker"
];
pictureLinks = [
    "https://corrodedparadox.com/",
    "https://www.faunwood.com/",
    "https://gusbus.space/"
];



pictureIndex = Math.floor(Math.random() * pictureLinks.length);

picture = document.getElementById("picture");
pictureImg = document.getElementById("picture-img");
pictureLink = document.getElementById("picture-link");
pictureLabel = document.getElementById("picture-label");

setPicture();

function changeChannel() {
    tvIndex++
    if(tvIndex > (tvImages.length - 1)) {
        tvIndex = 0;
    }
    tvImg.src = tvImg.src = "../assets/images/faves/blank.png";
    tvLink.href = "";
    tvLabel.innerText = "";
    tv.classList.add("tv-blank");
    setTimeout(()=> {
        tvImg.src = `../assets/images/faves/${tvImages[tvIndex]}`;
        tvLink.href = tvLinks[tvIndex];
        tvLabel.innerText = tvLabels[tvIndex];
        tv.classList.remove("tv-blank");
    }, 450);
    
}

function setPicture() {
    pictureImg.src = `../assets/images/faves/${pictureImages[pictureIndex]}`;
    pictureLink.href = pictureLinks[pictureIndex];
    pictureLabel.innerText = pictureLabels[pictureIndex];
}
function nextPicture() {
    pictureIndex++;
    if(pictureIndex > (pictureImages.length - 1)) {
        pictureIndex = 0;
    }
    setPicture();
}

function prevPicture() {
    pictureIndex--;
    if(pictureIndex < 0) {
        pictureIndex = pictureImages.length - 1;
    }
    setPicture();
}
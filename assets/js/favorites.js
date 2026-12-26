/*
TODO
remove hrefs and use click handler to check touch/click
when touched, display title with link at bottom of screen instead of navigating
add tv, arrange plushes
add picture frame
*/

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
tvLabel = document.getElementById("tv-label");

tvSmall = document.getElementById("tv-small");
tvImgSmall = document.getElementById("tv-img-small");
tvLabelSmall = document.getElementById("tv-label-small");

tvImg.src = `../assets/images/faves/${tvImages[tvIndex]}`;
tv.dataset.url = tvLinks[tvIndex];
tvLabel.innerText = tvLabels[tvIndex];
tvImgSmall.src = `../assets/images/faves/${tvImages[tvIndex]}`;
tvSmall.dataset.url = tvLinks[tvIndex];
tvLabelSmall.innerText = tvLabels[tvIndex];

items = document.getElementsByClassName("room-item");
Array.from(items).forEach(item => {
    if(item.classList.contains("dial") || item.classList.contains("arrow") || item.classList.contains("dial-small")) {
        return;
    }
    item.addEventListener('pointerup', (event) => {
        if(event.button == 2) {
            return;
        }
        if (event.pointerType === "mouse") {
            window.open(item.dataset.url, '_blank');
        }
        if (event.pointerType === "touch") {
            if(item.matches(':hover')) {
                window.open(item.dataset.url, '_blank');
            }
        }
    });
});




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
pictureLabel = document.getElementById("picture-label");
pictureSmall = document.getElementById("picture-small");
pictureImgSmall = document.getElementById("picture-img-small");
pictureLabelSmall = document.getElementById("picture-label-small");

setPicture();

function changeChannel() {
    tvIndex++
    if(tvIndex > (tvImages.length - 1)) {
        tvIndex = 0;
    }
    tvImg.src = tvImg.src = "../assets/images/faves/blank.png";
    tv.dataset.url = "";
    tvLabel.innerText = "";
    tv.classList.add("tv-blank");
    tvImgSmall.src = tvImg.src = "../assets/images/faves/blank.png";
    tvSmall.dataset.url = "";
    tvLabelSmall.innerText = "";
    tvSmall.classList.add("tv-blank");
    setTimeout(()=> {
        tvImg.src = `../assets/images/faves/${tvImages[tvIndex]}`;
        tv.dataset.url = tvLinks[tvIndex];
        tvLabel.innerText = tvLabels[tvIndex];
        tv.classList.remove("tv-blank");
        tvImgSmall.src = `../assets/images/faves/${tvImages[tvIndex]}`;
        tvSmall.dataset.url = tvLinks[tvIndex];
        tvLabelSmall.innerText = tvLabels[tvIndex];
        tvSmall.classList.remove("tv-blank");
    }, 450);
    
}

function setPicture() {
    pictureImg.src = `../assets/images/faves/${pictureImages[pictureIndex]}`;
    picture.dataset.url = pictureLinks[pictureIndex];
    pictureLabel.innerText = pictureLabels[pictureIndex];
    pictureImgSmall.src = `../assets/images/faves/${pictureImages[pictureIndex]}`;
    pictureSmall.dataset.url = pictureLinks[pictureIndex];
    pictureLabelSmall.innerText = pictureLabels[pictureIndex];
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
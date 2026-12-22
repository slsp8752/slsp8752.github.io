// https://stackoverflow.com/a/42755730
function capitalize(str){
    return str
        .toLowerCase()
        .split(' ')
        .map(function(word) {
            return word[0].toUpperCase() + word.substr(1);
        })
        .join(' ');
}

function copyEmail() {
    navigator.clipboard.writeText("srs965@gmail.com");
    const copyText = document.getElementById("email-copy-text");
    copyText.innerText = "COPIED!";
    setTimeout(()=> {
        copyText.innerText = "COPY";
    }, 1000)
}

function slugify(title) {
    if(title === " ̶D̶R̶O̶W̶N̶") {
        return "drown";
    } else if(title === "OVER&OVER&OVER") {
        return "over-over-over"
    } else if(title === "Print-a-Cat Button") {
        return 'print-a-cat-button'
    }
    return title.toLowerCase().replaceAll(" ", "-").replaceAll("'", "");
}

function deslug(slug) {
    if(slug === "drown") {
        return " ̶D̶R̶O̶W̶N̶";
    } else if(slug === "lcp-toppin-the-charts-trophy") {
        return "LCP 'Toppin the Charts' Trophy";
    } else if(slug === 'lcp-fear-the-reaper-trophy') {
        return "LCP 'Fear the Reaper' Trophy";
    } else if(slug === 'lcp-out-of-time-trophy') {
        return "LCP 'Out of Time' Trophy";
    } else if(slug === "over-over-over") {
        return "OVER&OVER&OVER";
    } else if(slug === "print-a-cat-button") {
        return "Print-a-Cat Button";
    } 
    const spaced = slug.replaceAll("-", " ");
    return capitalize(spaced);
}

function createElementWithClasses(elementType, classes) {
    const elem = document.createElement(elementType);
    classes.forEach(c => {
        elem.classList.add(c);
    });
    return elem;
}

function toggleNav() {
    const nav = document.getElementById("mobile-nav");
    const overlay = document.getElementById("dark-overlay");
    if(nav.style.opacity === "0" || nav.style.opacity === "") {
        nav.style.opacity = 1;
        nav.classList.add("nav-open");
        overlay.style.opacity = 0.7;
        overlay.style.pointerEvents = "all";                
    } else {
        nav.style.opacity = 0;
        nav.classList.remove("nav-open");
        overlay.style.opacity = 0;
        overlay.style.pointerEvents = "none";
    }
}
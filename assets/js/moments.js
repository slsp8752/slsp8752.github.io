// TODO: add more moments, mobile view

fetch('../../moments.json')
.then(response => response.json())
.then(data => {
    const momentsContainer = document.getElementById("moments-container");
    Array.from(data.moments).forEach((moment, index) => {
        const timelineContainer = createElementWithClasses("div", ["timeline-content-container"]);
        const timelineContent = createElementWithClasses("div", ["timeline-content"]);
        const isEven = index % 2 === 0;
        timelineContent.classList.add(isEven ? 'box-left' : "box-right");
        const timelineBox = createElementWithClasses("div", ["timeline-box", "content-box"]);
        timelineBox.classList.add(isEven ? 'bubble-left' : "bubble-right");
        const title = document.createElement("h2");
        title.innerText = moment.title;
        const node = createElementWithClasses("div", ["timeline-node"]);
        node.style.backgroundImage = `url(../assets/images/ui/${moment.image})`;
        function animateSpin(e) {
            e.target.classList.add("spin");
        }
        function removeSpin(e) {
            e.target.classList.remove("spin");
        }
        node.addEventListener("mouseover", animateSpin, false);
        node.addEventListener("animationiteration", removeSpin, false);
        timelineBox.appendChild(title);
        moment.description.forEach(p => {
            const description = document.createElement("p");
            description.innerText = p;
            timelineBox.appendChild(description);
        })
        timelineContent.appendChild(timelineBox);
        timelineContainer.appendChild(timelineContent);
        timelineContainer.appendChild(node);
        momentsContainer.appendChild(timelineContainer);
    })
});
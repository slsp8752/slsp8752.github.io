/*
- use decimals or hundreds for pride for less overlapping numbers
- add captions/descriptions/extra images to projects
- better image loading?
- nav links
- option to show high res version of images
    - home, projects, career, favorite things 
*/

var iso = new Isotope( '.grid', {
  itemSelector: '.gallery-image',
  masonry: {
    columnWidth: 160,
    fitWidth: true,
    gutter: 1
  },
    getSortData: {
        pride: function(itemElem) {
            return parseInt(Math.abs(itemElem.dataset.pride-10));
        },
        date: function (itemElem) {
            const dateString = itemElem.dataset.date;
            if (dateString.includes("-")) {
                const split = dateString.split("-");
                const diff = Date.parse(split[1]) - Date.parse(split[0]);
                return Date.parse(split[0]) + (diff/2);
            }
            return Date.parse(dateString);
        }
    }
});

sortType = "date";
projects = [];
tags = [];

var glide;

function sortBy(e) {
    sortType = e.target.value;
    updateLabels(sortType);
    iso.arrange({
        sortAscending: sortType !== 'date',
        sortBy: sortType
    });
}

function setFilter(checkboxName) {
    const checkbox = document.getElementById(checkboxName);
    // handle checkbox juggling
    if (checkbox.checked) {
        if(checkboxName == 'all') {
            tags.forEach(tag=> {
                document.getElementById(tag.toLowerCase().replace(' ', '-')).checked = false;
            })
        } else {
            document.getElementById('all').checked = false;
        }
    } else {
        if(checkboxName == 'all') {
            document.getElementById('all').checked = true;
            return;
        }
        if(tags.every(tag=>document.getElementById(tag.toLowerCase().replace(' ', '-')).checked == false)) {
            document.getElementById('all').checked = true;
        }
    }
    // sort images
    const checkboxes = Array.from(document.getElementsByClassName('filter-checkbox'));
    const activeTags = [];

    checkboxes.forEach(checkbox => {
        let checkboxId = checkbox.id;
        if(checkbox.checked) {
            activeTags.push(checkboxId);
        }
    });
    iso.arrange({
        filter: function( itemElem ) {
            return activeTags.includes('all') || Array.from(itemElem.classList).some(c => activeTags.includes(c));
        },
        sortBy: sortType,
        sortAscending: sortType !== 'date'
    });
}

function updateLabels(sortType) {
    var images = document.getElementsByClassName("gallery-image");
    Array.from(images).forEach(image => {
        var label = image.getElementsByClassName("project-meta")[0];
        label.innerText = "";
        if(sortType === "pride") {
            label.innerText = `${image.dataset[sortType]}/10`
        } else if(sortType === "random") {
            label.innerText = "";
        } else {
            label.innerText = image.dataset[sortType];
        }
    });
}

// https://stackoverflow.com/a/70524047
function parseLinks(text) {
    return text.replace(/\[([^\[]+)\](\(([^)]*))\)/gim, '<a target="_blank" href="$3">$1</a>');
}


const params = new Proxy(new URLSearchParams(window.location.search), {
  get: (searchParams, prop) => searchParams.get(prop),
});
let projectName = params.project
fetch('../../projects.json')
    .then(response => response.json())
    .then(data => {
        const elems = [];
        if(projectName != null) {
            data.projects.forEach(project => {
                projects.push(project);
            });
            const gallery = document.getElementsByClassName("filterable-gallery")[0];
            gallery.style.display = "none";
            const projectDiv = document.getElementById("single-project");
            projectDiv.style.display = "block";
            // handle single project parsing
            const loadedProject = projects.find(project => project.title.toLowerCase() === deslug(projectName).toLowerCase());
            const title = document.getElementById("project-name");
            if(loadedProject == null) {
                // handle non-valid project
                document.title = `??? - Slaton Spangler`;
                title.innerHTML = "The project you're looking for doesn't exist!";
                title.style.textAlign = "center";
                document.getElementById("slide-controls").style.display = "none";
                document.getElementById("glide-container").style.display = "none";
                document.getElementById("project-date").style.display = "none";
                const fourOFourImage = document.createElement("img");
                fourOFourImage.src = "../assets/images/ui/404dino.png";
                fourOFourImage.style.animation = "spCircRot 20s infinite linear"
                fourOFourImage.style.width = "25%";
                document.getElementById("project-big-photo-container").appendChild(fourOFourImage);

            } else {
                title.innerHTML = loadedProject.title;
                document.title = `${loadedProject.title} - Slaton Spangler`;
                const date = document.getElementById("project-date");
                date.innerHTML = loadedProject.date;
                const descriptionContainer = document.getElementById("project-description");
                if(loadedProject.description != null) {
                    loadedProject.description.forEach(paragraph => {
                    const p = document.createElement("p");
                    p.innerHTML = parseLinks(paragraph);
                    descriptionContainer.appendChild(p);
                });
                }

                loadedProject.media.forEach((mediaElem, index) => {
                    const li = document.createElement("li");
                    li.classList.add("glide__slide");
                    const photoContainer = document.createElement("div");
                    photoContainer.dataset.index = index.toString();
                    photoContainer.classList.add("slide-photo-container");
                    if(mediaElem.embed != null) {
                        const iframe = document.createElement("iframe");
                        iframe.width = 960;
                        iframe.height = 540;
                        iframe.src = mediaElem.embed;
                        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
                        iframe.referrerPolicy = "strict-origin-when-cross-origin";
                        iframe.allowFullscreen = true;
                        photoContainer.appendChild(iframe);
                        // <iframe width="560" height="315" src="https://www.youtube.com/embed/-t04e5K-CBg?si=mCgnICzfPggwPdSH" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                    } else {
                        const photo = document.createElement("img");
                        photo.classList.add("slide-photo");
                        photo.src = `../assets/images/projects/${mediaElem.file}`;
                        photoContainer.appendChild(photo);
                    }
                    const captionDiv = document.createElement("div");
                    captionDiv.classList.add("center-text");
                    captionDiv.classList.add("caption");
                    const captionParagraph = document.createElement("p");
                    captionParagraph.innerHTML = mediaElem.caption;
                    captionDiv.appendChild(captionParagraph);
                    li.appendChild(photoContainer);
                    li.appendChild(captionDiv);
                    document.getElementById("slide-list").appendChild(li);
                    if(loadedProject.media.length > 1) {
                        const bullet = document.createElement("button");
                        bullet.classList.add("glide__bullet");
                        bullet.dataset.glideDir = `=${index}`;
                        document.getElementById("bullets").appendChild(bullet);
                    }
                });
                if(loadedProject.media.length > 1) {
                    glide = new Glide('#slides', {
                        type: 'carousel',
                        perView: 1,
                        gap: 10
                    });

                    glide.on("run", function() {
                        const bullets = document.getElementsByClassName("glide__bullet");
                        Array.from(bullets).forEach(bullet => {
                            bullet.classList.remove("glide__bullet--active")
                        });
                    bullets[glide.index].classList.add("glide__bullet--active");
                    });
                    Promise.all(Array.from(document.images).filter(img => !img.complete).map(img => new Promise(resolve => { img.onload = img.onerror = resolve; }))).then(() => {
                        glide.mount();
                    });     
                } else {
                    document.getElementById("slide-controls").style.display = "none";
                }
            }
        } else {
            document.getElementById("projects-title").style.display = "block";
            document.getElementsByClassName("controls")[0].style.display = "flex";
            data.projects.forEach(project => {
                projects.push(project);
                const anchor = document.createElement("a");
                anchor.href = `?project=${slugify(project.title)}`;
                var container = document.createElement("div");
                container.classList.add("gallery-image");
                container.classList.add("grid-item");
                container.classList.add("image-container");
                var img = document.createElement("img");
                img.classList.add("labelled-image");
                img.src = `/assets/images/projects/${project.media[0].file}`;
                img.width = 300;
                img.height = 300;
                project.tags.forEach(tag=> {
                    container.classList.add(tag.toLowerCase().replaceAll(' ', '-'));
                    if(!tags.includes(tag)) {
                        tags.push(tag);
                    }
                });
                container.dataset.pride = project.pride;
                container.dataset.date = project.date;
                var meta = document.createElement("span");
                var descCont = document.createElement("div");
                var desc = document.createElement("p");
                descCont.classList.add("project-desc");
                desc.innerText = project.title;
                descCont.appendChild(desc);
                meta.classList.add("project-label");
                meta.classList.add("project-meta");
                meta.innerText = project.date;
                container.appendChild(meta);
                container.appendChild(img);
                container.appendChild(descCont);
                var gallery = document.getElementById("gallery");
                gallery.style.visibility = "hidden";
                anchor.appendChild(container);
                gallery.appendChild(anchor);
                elems.push(anchor);
            });
            function createCheckbox(name, checked=false) {
                const galleryControls = document.getElementById("gallery-filters");
                var div = document.createElement("div");
                var capitalizedTag = name.charAt(0).toUpperCase() + name.slice(1);
                var input = document.createElement("input");
                input.id = name.toLowerCase().replaceAll(' ', '-');
                input.onchange = function(){setFilter(name.toLowerCase().replaceAll(' ', '-'))};
                input.classList.add('filter-checkbox');
                input.autocomplete = "off";
                input.type = "checkbox";
                input.checked = checked;

                var label = document.createElement("label");
                label.htmlFor = name.toLowerCase().replaceAll(' ', '-');
                label.innerHTML = capitalizedTag;
                label.classList.add('filter-label');
                
                div.appendChild(input);
                div.appendChild(label);
                galleryControls.appendChild(div);
            }

            createCheckbox('all', true);
            tags.forEach(tag => {
                createCheckbox(tag);
            });
            iso.addItems( elems );
            // https://stackoverflow.com/questions/11071314/javascript-execute-after-all-images-have-loaded
            Promise.all(Array.from(document.images).filter(img => !img.complete).map(img => new Promise(resolve => { img.onload = img.onerror = resolve; }))).then(() => {
                iso.arrange({
                    sortAscending: sortType !== 'date',
                    sortBy: sortType
                });
                document.getElementById('gallery').style.visibility = "visible";
                document.getElementsByClassName("loading")[0].style.display = "none";
            });
        }
    })
.catch(error => console.error('Error fetching JSON:', error));




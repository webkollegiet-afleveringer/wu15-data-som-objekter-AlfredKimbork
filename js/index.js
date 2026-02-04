// slå dig løs her... 

// -- hero --
document.querySelector(".hero").innerHTML = `
    <img class="hero__banner" src="${hero.image}" alt="">
    <div class="hero__card">
        <h1 class="banner__heading --serif">${hero.headline.slice(0, 20)} <span class="--orange --serif">${hero.headline.slice(20, 34)}</span>${hero.headline.slice(34)}</h1>
        <p class="banner__content --grey">${hero.copy}</p>
        <a href="#" class="--btn --bg-orange"><img src="${hero.icon}" alt=""> explore</a>
    </div>
`;

// -- services --
const servicesSect = document.querySelector(".services");
document.querySelector(".services").classList.add("--center");

services.forEach(service => {
    servicesSect.innerHTML += `
        <article class="services__card">
            <img class="__illustration" src="${service.illustration}" alt="">
            <article class="card__content">
                <h2 class="card__heading --serif">${service.headline}</h2>
                <p class="banner__content --grey --light">${service.text}</p>
                <a href="#" class="--orange --bold">${service.linktext}</a>
            </article>
        </article>
    `;
});

// -- facilities --
const facilitiesSect = document.querySelector(".facilities");
facilitiesSect.classList.add("--center");

facilitiesSect.innerHTML = `<h2 class="facilities__heading --serif">${facilities.headline}</h2>`;
facilities.options.forEach(facility => {
    facilitiesSect.innerHTML += `
        <article class="facility__card">
            <img class="__icon" src="${facility.icon}" alt="">
            <article class="card__content">
                <h3 class="card__heading --serif">${facility.headline}</h2>
                <p class="banner__content --grey --light">${facility.text}</p>
                <a href="#" class="--orange --bold">show me more</a>
            </article>
        </article>
    `;
})

// -- sites --
const sitesSect = document.querySelector(".sites");
sitesSect.classList.add("--center");

sitesSect.innerHTML = `
    <aside class="sites__header">
        <h2 class="sites__heading --serif">${sites.headline}</h2>
        <p class="sites__desc --grey --light">${sites.text}</p>
        <a href="#" class="--btn --bg-orange"><img src="${sites.btnicon}" alt=""> start</a>
    </aside>
`;
sites.places.forEach(place => {
sitesSect.innerHTML += `
    <article class="sites__card">
        <img class="__banner" src="${place.img}" alt="">
        <h3 class="--serif">${place.name}</h3>
        <p class="--small --grey --light">${place.city}</p>
        <a href="#" class="--orange">View the Site</a> 
    </article>
`;

})

// -- advantages--
const advantagesSect = document.querySelector(".advantages");
advantagesSect.classList.add("--center");

advantagesSect.innerHTML = `<h2 class="advantages__heading --serif">Our Advantages</h2>`;
advantages.forEach(advantage => {
    advantagesSect.innerHTML += `
        <article class="advantages__card">
            <img class="__icon" src="${advantage.icon}" alt="">
            <article class="card__content">
                <h3 class="card__heading --serif">${advantage.headline}</h2>
                <p class="banner__content --grey --light">${advantage.text}</p>
            </article>
        </article>
    `;
});

// -- footer --
const footerSect = document.querySelector(".footer");

footerSect.innerHTML += `
    <h2 class="--row-1 --serif">${footer.headline}</h2>
    <h3 class="footer__slogan --serif">${footer.slogan}</h2>
`;

footer.lists.forEach(list => {
    footerSect.innerHTML += `<h4 class="--row-1 --serif">${list.headline}</h4>`;

    let ul = document.createElement("ul");
    ul.classList.add("footer__list")
    list.links.forEach(link => {
        ul.innerHTML += `<li><a href="#" class="--light --black">${link}</a></li>`
    });
    footerSect.append(ul)
})

let legalsSect = document.createElement("section");
legalsSect.classList.add("footer__legals")
legalsSect.innerHTML += `<small class="--light">${footer.legals.copyright}</small>`;

let ul = document.createElement("ul");
ul.classList.add("legals__list")
footer.legals.links.forEach(link => {
    ul.innerHTML += `<li><a href="#" class="--light --black">${link}</a></li>`;
});

legalsSect.append(ul);
footerSect.append(legalsSect);

//eksempel på at udskrive alle overskrifter i services i konsollen:
// services.forEach(service => console.log(service.headline))

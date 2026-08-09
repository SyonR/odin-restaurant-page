import homePage from "./home";
import menuPage from "./menu";
import contactPage from "./contactUs";

if (process.env.NODE_ENV !== 'production') {
    console.log('Looks like we are in development mode!');
}

const homeButton = document.querySelector("#home");
const menuButton = document.querySelector("#menu");
const contactButton = document.querySelector("#contact");

const content = document.querySelector("#content");

homePage();

homeButton.addEventListener("click", () => {
    content.replaceChildren();
    homePage();
})
menuButton.addEventListener("click", () => {
    content.replaceChildren();
    menuPage();
})
contactButton.addEventListener("click", () => {
    content.replaceChildren();
    contactPage();
})
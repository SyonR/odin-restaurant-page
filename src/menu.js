import "./styles.css";
import banhMi from "../images/banh_mi.jpg";
import beefPho from "../images/beef_pho.jpg";
import phoGaChicken from "../images/pho_ga_chicken.jpg";
import phoLucLac from "../images/shaking_beef_pho_luc_lac.jpg";

export default function menuPage() {
    const images = [{img: banhMi, name: "Banh Mi"},
    {img: beefPho, name: "Beef Pho"},
    {img: phoGaChicken, name: "Pho Ga Chicken"},
    {img: phoLucLac, name: "Shaking Beef Pho Luc Lac"}]

    let contents = document.querySelector("#content");

    const menuCard = document.createElement("div");
    menuCard.classList.add("card");
    menuCard.textContent = "Some Dishes:";

    const menuList = document.createElement("ul");

    images.forEach((image) => {
        const menuItem = document.createElement("li");

        const itemCard = document.createElement("div");
        itemCard.classList.add("card");
        itemCard.textContent = image.name;

        const itemImage = document.createElement("img");
        itemImage.classList.add("image");
        itemImage.src = image.img;
        itemCard.appendChild(itemImage);
        
        menuItem.appendChild(itemCard);
        menuList.appendChild(menuItem);
    })

    menuCard.appendChild(menuList);
    contents.appendChild(menuCard);
}

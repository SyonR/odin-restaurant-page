import "./styles.css";

export default function menuPage() {
    let contents = document.querySelector("#content");

    const contactCard = document.createElement("div");
    contactCard.classList.add("card");
    contactCard.textContent = "John Doe - Manager";

    const email = document.createElement("p");
    email.textContent = "johndoe@gmail.com";
    contactCard.appendChild(email);

    const phoneNumber = document.createElement("p");
    phoneNumber.textContent = "111-111-1111";
    contactCard.appendChild(phoneNumber);

    contents.appendChild(contactCard);
}
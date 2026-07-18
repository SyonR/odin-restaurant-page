import "./styles.css";
import vietFresh from "../images/viet_fresh.png";

export default function homePage() {
    const schedule = ["Mon 8:30 am - 06:30 pm",
        "Tue 10:30 am - 09:00 pm",
        "Wed 10:30 am - 09:00 pm",
        "Thu 10:30 am - 09:00 pm",
        "Fri 10:30 am - 09:00 pm",
        "Sat 12:30 pm - 07:00 pm",
        "Sun 12:30 pm - 07:00 pm",
    ]

    let contents = document.querySelector("#content");

    const titleCard = document.createElement("div");
    titleCard.classList.add("card");
    titleCard.textContent = "Pho Viet Fresh";
    titleCard.style.fontSize = "3rem";
    contents.appendChild(titleCard);

    const imageCard = document.createElement("div");
    imageCard.classList.add("card");
    const titleImage = document.createElement("img");
    titleImage.classList.add("image");
    titleImage.src = vietFresh;
    imageCard.appendChild(titleImage);
    contents.appendChild(imageCard);

    const scheduleCard = document.createElement("div");
    scheduleCard.classList.add("card");
    scheduleCard.textContent = "Hours:";

    const hoursList = document.createElement("ul");
    hoursList.classList.add("card");

    schedule.forEach((hoursElement) => {
        const hoursText = document.createElement("li");
        hoursText.textContent = hoursElement;
        hoursList.appendChild(hoursText);
    })

    scheduleCard.appendChild(hoursList);
    contents.appendChild(scheduleCard);

    const locationCard = document.createElement("div");
    locationCard.classList.add("card");
    locationCard.textContent = "Location:";
    const location = document.createElement("p");
    location.textContent = "1844 Justin Rd, Highland Village, TX 75077";
    locationCard.appendChild(location);
    contents.appendChild(locationCard);
}


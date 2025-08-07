const styles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}
body {
  background-color: #f0f0f0;
}
#container {
  width: 80%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  gap: 30px;
}
.artist-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  padding: 15px;
  width: calc(33.333% - 40px);
  box-sizing: border-box;
}
.artist-card img {
  max-width: 100%;
  border-radius: 8px;
}
.artist-details {
  display: flex;
  flex-direction: column;
  margin-top: 8px;
}
.artist-details p {
  margin: 3px 0;
  font-weight: 500;
  font-family: sans-serif;
}
    `;
const styleSheet = document.createElement("style");
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);

const container = document.getElementById("container");
const artists = [
  {
    name: "Fola",
    image: "images/fola.jpeg",
    age: 27,
    gender: "Male",
    country: "Nigeria",
  },
  {
    name: "Tems",
    image: "/images/tems.webp",
    age: 29,
    gender: "Female",
    country: "Nigeria",
  },
  {
    name: "Omah Lay",
    image: "/images/omah_lay.webp",
    age: 27,
    gender: "Male",
    country: "Nigeria",
  },
];

function createArtistCard(artist) {
  const card = document.createElement("div");
  card.className = "artist-card";

  const img = document.createElement("img");
  img.src = artist.image;
  img.alt = `${artist.name}'s image`;
  img.style.width = "100%";
  img.style.borderRadius = "8px";
  img.style.height = "250px";

  const name = document.createElement("h2");
  name.textContent = artist.name;
  name.style.marginTop = "10px";

  const details = document.createElement("div");
  const age = document.createElement("p");
  const gender = document.createElement("p");
  const country = document.createElement("p");
  age.textContent = `Age: ${artist.age}`;
  gender.textContent += `Gender: ${artist.gender}`;
  country.textContent += `Country: ${artist.country}`;
  details.classList.add("artist-details");
  card.appendChild(img);
  card.appendChild(name);
  details.appendChild(age);
  details.appendChild(gender);
  details.appendChild(country);
  card.appendChild(details);

  return card;
}

artists.forEach((artist) => {
  const artistCard = createArtistCard(artist);
  container.appendChild(artistCard);
});

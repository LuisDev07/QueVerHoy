// Agrega o elimina sitios editando esta lista.
// En `categories` puedes usar "movies", "anime" o ambas.
const platforms = [
  {
    name: "AnimeAV1",
    categories: [ "anime"],
    url: "https://animeav1.com/",
    description: "Anime español latino y subtitulado, películas y series de anime."
  },
  {
    name: "AnimeOnline",
    categories: ["anime"],
    url: "https://ver2.animeonline.ninja/",
    description: "Anime español latino y subtitulado, películas y series de anime."
  },
  {
    name: "jkanime",
    categories: ["anime"],
    url: "https://jkanime.net/",
    description: "Anime subtitulado, películas y series de anime."
  },
  {
    name: "TioAnime",
    categories: ["anime"],
    url: "  https://tioanime.com/",
    description: "Anime subtitulado, películas y series de anime."
  },


  {
    name: "Repelisplus",
    categories: ["movies"],
    url: "https://repelisplus.cc/",
    description: "Películas y series"
  },
  {
    name: "LaMovie",
    categories: ["movies"],
    url: "https://lamovie.org/",
    description: "Peliculas y series en streaming"
  },
  {
    name: "Gnulahd",
    categories: ["movies"],
    url: "https://ww3.gnulahd.nu/",
    description: "Peliculas y series en streaming mucho mas."
  },
  {
    name: "Sololatino",
    categories: ["movies"],
    url: "https://sololatino.net/",
    description: "Anime, Peliculas y series en streaming mucho mas."
  },
.
  {
    name: "cuevanas3",
    categories: ["movies"],
    url: "https://cuevanas3.pro/",
    description: "Peliculas y series en streaming mucho mas."
  }, 

 {
    name: "pelisforte",
    categories: ["movies"],
    url: "https://www2.pelisforte.se/",
    description: "Peliculas y series en streaming mucho mas."
  }
   


];

function createPlatformCard(platform, categoryName, iconPath) {
  const card = document.createElement("article");
  card.className = "platform-card";

  const top = document.createElement("div");
  top.className = "platform-card__top";

  const icon = document.createElement("img");
  icon.className = "platform-card__mark";
  icon.src = iconPath;
  icon.alt = "";
  icon.loading = "lazy";

  const badge = document.createElement("span");
  badge.className = "platform-card__badge";
  badge.textContent = categoryName;

  const title = document.createElement("h3");
  title.textContent = platform.name;

  const description = document.createElement("p");
  description.textContent = platform.description;

  const link = document.createElement("a");
  link.className = "platform-card__link";
  link.href = platform.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Visitar sitio No oficial";

  top.append(icon, badge);
  card.append(top, title, description, link);
  return card;
}

function renderCatalog(containerId, category, categoryName, iconPath) {
  const container = document.getElementById(containerId);
  if (!container) {
    throw new Error(`No se encontró el contenedor: ${containerId}`);
  }

  const cards = platforms
    .filter((platform) => platform.categories.includes(category))
    .map((platform) => createPlatformCard(platform, categoryName, iconPath));

  if (cards.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "catalog-empty";
    emptyMessage.textContent = "No hay sitios en esta categoría todavía.";
    container.replaceChildren(emptyMessage);
    return;
  }

  container.replaceChildren(...cards);
}

renderCatalog("peliculas-grid", "movies", "Películas y series", "static/img/icon-movies.svg");
renderCatalog("animes-grid", "anime", "Anime", "static/img/icon-anime.svg");

// ✅ Your NewsAPI key
const apiKey = "9a4f29a6296f45d9bc053d0194181284";

// Get only Chelsea FC-related articles
const url = `https://newsapi.org/v2/everything?q="Chelsea%20FC"%20OR%20"Chelsea%20Football%20Club"%20OR%20"Chelsea%20FC%20news"&language=en&sortBy=publishedAt&pageSize=10&apiKey=${apiKey}`;

const newsContainer = document.getElementById("news-container");

async function getNews() {
  newsContainer.innerHTML = "Loading Chelsea news...";

  try {
    const response = await fetch(url);
    const data = await response.json();

    // ✅ Only keep articles where "Chelsea" appears 3+ times
    const chelseaArticles = data.articles.filter((article) => {
      const text = (article.title + " " + article.description + " " + article.content).toLowerCase();
      const chelseaMentions = (text.match(/chelsea/g) || []).length;
      return chelseaMentions >= 3;
    });

    const articles = chelseaArticles.slice(0, 5);
    newsContainer.innerHTML = "";

    if (articles.length === 0) {
      newsContainer.innerHTML = "No strong Chelsea FC news found right now 😢";
      return;
    }

    // 📰 Display each article (with image)
    articles.forEach((article) => {
      const div = document.createElement("div");
      div.className = "news-item";

      const imageUrl = article.urlToImage
        ? article.urlToImage
        : "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg"; // fallback image

      div.innerHTML = `
        <img src="${imageUrl}" alt="News image">
        <div class="news-content">
          <a href="${article.url}" target="_blank">${article.title}</a>
          <p>${article.source.name}</p>
        </div>
      `;

      newsContainer.appendChild(div);
    });

    // 🕒 Add "Last updated" time
    const updateTime = new Date().toLocaleTimeString();
    const updateMessage = document.createElement("p");
    updateMessage.textContent = `Last updated at ${updateTime}`;
    updateMessage.style.marginTop = "20px";
    updateMessage.style.fontStyle = "italic";
    newsContainer.appendChild(updateMessage);

  } catch (error) {
    newsContainer.innerHTML = "Sorry, failed to load Chelsea news 😢";
    console.error("Error fetching news:", error);
  }
}

// Run the function when the page loads
getNews();

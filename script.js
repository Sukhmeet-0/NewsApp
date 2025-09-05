const API_KEY = "1db4eecb7b3f463fa8d3afa05edf28d5"
const url = "https://newsapi.org/v2/everything?q="

window.addEventListener('load',()=>fetchNews("India"));

async function fetchNews(query){
    const response = await fetch(`${url}${query}&apiKey=${API_KEY}`)
    const data = await response.json();
    // console.log(data)
    bindData(data.articles);
} 

function bindData(articles){
    const cardsContainer = document.getElementById('cards-container')
    const newsCardTemplate = document.getElementById('template-news-card')

    cardsContainer.innerHTML='';
    articles.forEach(article => {
        if(!article.urlToImage)return;
        const cardClone = newsCardTemplate.content.cloneNode(true);
        fillDataInCard(cardClone,article)
        cardsContainer.appendChild(cardClone)
    });
}

function fillDataInCard(cardClone,article){
    const newsImg = cardClone.querySelector('#news-img')
    const newsTitle = cardClone.querySelector('#news-title')
    const newsSource = cardClone.querySelector('#news-source')
    const newsDescription = cardClone.querySelector('#news-description')

    newsImg.src = article.urlToImage;
    newsTitle.innerHTML = article.title;
    newsDescription.innerHTML = article.description 
    
    const date = new Date(article.publishedAt).toLocaleString("en-US",{
        timeZone:'Asia/Jakarta'
    });
    newsSource.innerHTML = `${article.source.name} - ${date}`

    cardClone.firstElementChild.addEventListener('click',()=>{
        window.open(article.url,"_blank")
    })
}

let currentSelectedNav = null;
// function onNavItemClick(id){;
//     fetchNews(id);
//    const navItem = document.getElementById(id);

//     // If a previous item exists, remove its 'active' class
//     if (currentSelectedNav !== null) {
//         currentSelectedNav.classList.remove('active');
//     }

//     // Set the new item as the current one
//     currentSelectedNav = navItem;

//     // Add the 'active' class to the newly selected item
//     currentSelectedNav.classList.add('active');
// }

const searchButton = document.getElementById('search-button');
const searchText = document.getElementById('search-text');

searchButton.addEventListener('click',()=>{
    const query = searchText.value;
    if(!query){
        return;
    }
    fetchNews(query);
    currentSelectedNav?.classList.remove('active');
    currentSelectedNav = null;
})

function reload(){
    window.location.reload()
}
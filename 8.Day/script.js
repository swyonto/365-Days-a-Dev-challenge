let searchInput = document.querySelector(".searchInput");
let searchBtn = document.querySelector(".searchBtn");
let profileDetailsDiv = document.querySelector(".profileDetails");
let loaderDiv = document.querySelector(".loader");
let repoContainer = document.querySelector(".repoContainer");



// EventListeners

searchInput.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        handleSearch()
    }
})
searchBtn.addEventListener("click",handleSearch);



function handleSearch() {
   let userName = searchInput.value.trim();
  if (!userName) return ;
throttleGetUser(userName)
}



function throttle(fn , limit){
 let lastCall = 0 ;
 return function(...arg){
   let  now = Date.now()
    if( now - lastCall  >= limit){
        lastCall = now
        searchBtn.disabled = true;
        searchBtn.style.backgroundColor= "black"
        fn(...arg)
        setTimeout(() => {
            searchBtn.disabled = false;
            searchBtn.style.backgroundColor= "#238636"
        }, limit);
    }
 }
}


const throttleGetUser = throttle(getUser , 2000);


function showLoading(isLoading) {
  if (isLoading) {
    loaderDiv.style.display = "block";

  } else {
    loaderDiv.style.display = "none";
  }
}

function showError(error) {
    console.log(error);
    profileDetailsDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
}
async function fetchUser(userName) {
  const urlProfile = `https://api.github.com/users/${userName}`;
  let res = await fetch(urlProfile);

  if (!res.ok) {
    if (res.status == 404) throw new Error(`Unable to find user  : ${userName}`);
    if (res.status == 403) throw new Error("Rate limit hit. Wait a minute.");
    throw new Error("Something went wrong");
  }
  let data = await res.json();
  console.log(data);
  return data;
}
async function fetchRepo(userName) {
  const urlRepo = `https://api.github.com/users/${userName}/repos?sort=stars&per_page=10`;
  let res = await fetch(urlRepo);
  if (!res.ok) {
    if (res.status == 404) throw new Error(`Unable to find user  : ${userName}`);
    if (res.status == 403) throw new Error("Rate limit hit. Wait a minute.");
    throw new Error("Something went wrong");
  }
  let data = await res.json();
  console.log("repo", data);
  return data;
}

async function getUser(userName) {
  showLoading(true);
  try {
    const user = await fetchUser(userName);
    const repos = await fetchRepo(userName);
    renderUser(user, repos);
    
  } catch (error) {
    showError(error);
  }
  showLoading(false);
}

function renderUser(user, repos) {
  profileDetailsDiv.innerHTML = "";
  repoContainer.innerHTML = "";
  profileDetailsDiv.innerHTML = `<div class="mainDetials">
                <div class="imgContainer">
                    <img src="${user.avatar_url}" alt="User image">
                </div>
                <h1>${user.login} <span>(${user.name} )</span></h1>
            </div>
            <div class="contentContainer">
                <p class="bio">Bio : ${user.bio || "No bio available"}</p>
                <div class="followerContainer">
                    <h4 class="followers">Followers : ${user.followers}</h4>
                    <h4 class="following">Following : ${user.following}</h4>
                </div>
            </div>
`;


repos.forEach(repo=> {
   repoContainer.innerHTML += `
    <a   target="_blank" href="${repo.html_url}">
                 <div class="repo">
                   <div class="top">
                    <span class="repoName">${repo.name}</span>
                   </div>
                   <div class="bottom">  <span class="repoStars">⭐ ${repo.stargazers_count}</span>
                    <span class="repoLang">${repo.language || "no Language"}</span>
                    <span class="repoDescription">${repo.description || "no description "}</span>
                </div>
                </div>
               </a>`
});
}

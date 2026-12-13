// Для подключения каталога Jamendo вставь свой Client ID ниже.
// Получить его можно на https://developer.jamendo.com/
const JAMENDO_CLIENT_ID = "PASTE_YOUR_JAMENDO_CLIENT_ID_HERE";

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const audio = document.getElementById("audio");
const player = document.getElementById("player");
const playPause = document.getElementById("playPause");
let currentTrack = null;

function applyTheme(theme){
  root.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "☾" : "☀";
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#101115" : "#f3f4f6";
  localStorage.setItem("rawwave-theme", theme);
}
applyTheme(localStorage.getItem("rawwave-theme") || "dark");
themeToggle.addEventListener("click",()=>applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));

async function searchTracks(term=""){
  const msg=document.getElementById("message"), list=document.getElementById("trackList");
  if(JAMENDO_CLIENT_ID.startsWith("PASTE_")){
    msg.textContent="Каталог пока не подключён. Нужен бесплатный Jamendo Client ID; интерфейс и переключение тем уже работают.";
    return;
  }
  msg.textContent="Ищем музыку…"; list.innerHTML="";
  try{
    const params=new URLSearchParams({client_id:JAMENDO_CLIENT_ID,format:"json",limit:"25",order:"popularity_total",audioformat:"mp31"});
    if(term) params.set("search",term);
    const res=await fetch("https://api.jamendo.com/v3.0/tracks/?"+params);
    if(!res.ok) throw new Error("Каталог временно недоступен");
    const data=await res.json();
    const tracks=(data.results||[]).filter(t=>t.audio);
    msg.textContent=tracks.length?"": "Ничего не найдено.";
    document.getElementById("trackCount").textContent=tracks.length+" треков";
    tracks.forEach(t=>{
      const row=document.createElement("div"); row.className="track";
      const cover=document.createElement(t.album_image?"img":"div"); cover.className="cover";
      if(t.album_image){cover.src=t.album_image;cover.alt="";}else cover.textContent="♫";
      const info=document.createElement("div");info.className="track-info";
      const title=document.createElement("strong");title.textContent=t.name;
      const artist=document.createElement("span");artist.textContent=t.artist_name;
      info.append(title,artist);
      const btn=document.createElement("button");btn.className="track-play";btn.textContent="▶";btn.setAttribute("aria-label","Воспроизвести");
      btn.addEventListener("click",()=>playTrack(t));
      row.append(cover,info,btn);list.append(row);
    });
  }catch(e){msg.textContent=e.message||"Ошибка загрузки каталога.";}
}
function playTrack(t){
  currentTrack=t;audio.src=t.audio;audio.play().catch(()=>{});
  player.classList.remove("hidden");
  document.getElementById("playerTitle").textContent=t.name;
  document.getElementById("playerArtist").textContent=t.artist_name;
  document.getElementById("playerArt").textContent="♫";
  playPause.textContent="Ⅱ";
}
playPause.addEventListener("click",()=>{if(!currentTrack)return;if(audio.paused){audio.play();playPause.textContent="Ⅱ";}else{audio.pause();playPause.textContent="▶";}});
audio.addEventListener("timeupdate",()=>{const p=audio.duration?audio.currentTime/audio.duration*100:0;document.getElementById("progressFill").style.width=p+"%";});
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();searchTracks(document.getElementById("searchInput").value.trim());});
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));btn.classList.add("active");
  const tab=btn.dataset.tab;
  if(tab==="search"){document.getElementById("searchInput").focus();}
  else if(tab==="library"){document.getElementById("listHeading").textContent="Медиатека";document.getElementById("message").textContent="Избранное и плейлисты добавим следующим этапом.";}
  else if(tab==="settings"){document.getElementById("listHeading").textContent="Настройки";document.getElementById("message").textContent="Тема переключается кнопкой вверху экрана.";}
  else{document.getElementById("listHeading").textContent="Популярное";searchTracks();}
}));
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));

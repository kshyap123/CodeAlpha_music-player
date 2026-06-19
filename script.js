const songs = [
{
title:"Dream Song",
artist:"Artist One",
src:"songs/song1.mp3",
cover:"images/cover1.jpg"
},
{
title:"Night Vibes",
artist:"Artist Two",
src:"songs/song2.mp3",
cover:"images/cover2.jpg"
},
{
title:"Future Beats",
artist:"Artist Three",
src:"songs/song3.mp3",
cover:"images/cover3.jpg"
}
];

let currentSong = 0;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const playlist = document.getElementById("playlist");
const disc = document.getElementById("disc");

function loadSong(index){
title.textContent = songs[index].title;
artist.textContent = songs[index].artist;
audio.src = songs[index].src;
cover.src = songs[index].cover;
updateActive();
}

function playSong(){
audio.play();
playBtn.innerHTML =
'<i class="fas fa-pause"></i>';
disc.classList.add("spin");
}

function pauseSong(){
audio.pause();
playBtn.innerHTML =
'<i class="fas fa-play"></i>';
disc.classList.remove("spin");
}

playBtn.addEventListener("click",()=>{
if(audio.paused){
playSong();
}else{
pauseSong();
}
});

function nextSong(){
currentSong++;
if(currentSong >= songs.length){
currentSong = 0;
}
loadSong(currentSong);
playSong();
}

function prevSong(){
currentSong--;
if(currentSong < 0){
currentSong = songs.length-1;
}
loadSong(currentSong);
playSong();
}

nextBtn.addEventListener("click",nextSong);
prevBtn.addEventListener("click",prevSong);

audio.addEventListener("timeupdate",()=>{
progress.max = audio.duration || 0;
progress.value = audio.currentTime;

currentTime.textContent =
formatTime(audio.currentTime);

duration.textContent =
formatTime(audio.duration);
});

progress.addEventListener("input",()=>{
audio.currentTime = progress.value;
});

volume.addEventListener("input",()=>{
audio.volume = volume.value;
});

audio.addEventListener("ended",()=>{
nextSong();
});

function formatTime(time){
if(isNaN(time)) return "0:00";

let min = Math.floor(time/60);
let sec = Math.floor(time%60)
.toString()
.padStart(2,"0");

return `${min}:${sec}`;
}

songs.forEach((song,index)=>{
const li = document.createElement("li");
li.textContent =
`${song.title} - ${song.artist}`;

li.addEventListener("click",()=>{
currentSong = index;
loadSong(index);
playSong();
});

playlist.appendChild(li);
});

function updateActive(){
document.querySelectorAll("#playlist li")
.forEach(li=>li.classList.remove("active"));

const items =
document.querySelectorAll("#playlist li");

if(items[currentSong]){
items[currentSong]
.classList.add("active");
}
}

loadSong(currentSong);
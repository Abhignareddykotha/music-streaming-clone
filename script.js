let songs = [
{
title:"Song 1",
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
cover:"https://picsum.photos/200?1"
},
{
title:"Song 2",
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
cover:"https://picsum.photos/200?2"
},
{
title:"Song 3",
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
cover:"https://picsum.photos/200?3"
}
];

let audio = document.getElementById("audio");
let title = document.getElementById("title");
let cover = document.getElementById("cover");
let songList = document.getElementById("songList");

let index = 0;

function loadSong(i){
audio.pause();
audio.src = songs[i].src;
title.innerText = songs[i].title;
cover.src = songs[i].cover;
}

function togglePlay(){
if(audio.paused){
audio.play();
}else{
audio.pause();
}
}

function nextSong(){
index = (index + 1) % songs.length;
loadSong(index);
audio.play();
}

function prevSong(){
index = (index - 1 + songs.length) % songs.length;
loadSong(index);
audio.play();
}

songs.forEach((song,i)=>{
let li = document.createElement("li");
li.innerText = song.title;

li.addEventListener("click", ()=>{
index = i;
loadSong(index);
audio.play();
});

songList.appendChild(li);
});

loadSong(index);
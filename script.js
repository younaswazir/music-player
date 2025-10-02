let song = document.getElementById('song');
let progress = document.getElementById('progress');
let ctrlIcon = document.getElementById('ctrlIcon');
let songSrc = document.getElementById('song-src');
let thumbSrc = document.getElementById('thumb');
let backwardBtn = document.getElementById('backward');
let forwardBtn = document.getElementById('forward');
let songs = [
    {
        thumbSrc: 'media/tum.jfif',
        songSrc: 'media/tum.mpeg'
    },
    {
        thumbSrc: 'media/thmb.jpeg',
        songSrc: 'media/sayara.mpeg'
    }
]

let currentSongIndex = 0;

function loadSong(indx){
    songSrc.src = songs[indx].songSrc;
    thumbSrc.src = songs[indx].thumbSrc;
    song.load();
    song.play();
    ctrlIcon.classList.remove('fa-play');
    ctrlIcon.classList.add('fa-pause');
}

song.onloadeddata = function(){
    progress.max = song.duration;
    progress.value = song.currentTime;
}

function playPause(){
    if(ctrlIcon.classList.contains('fa-pause')){
        song.pause();
        ctrlIcon.classList.remove('fa-pause');
        ctrlIcon.classList.add('fa-play')
    }else{
        song.play();
        ctrlIcon.classList.remove('fa-play');
        ctrlIcon.classList.add('fa-pause')
    }
}

if(song.play()){
    setInterval(() => {
        progress.value = song.currentTime;
    }, 500)
}

progress.onchange = function() {
    song.play();
    song.currentTime = progress.value;
    ctrlIcon.classList.add('fa-pause');
    ctrlIcon.classList.remove('fa-play')
}

forwardBtn.addEventListener('click', function(){
    currentSongIndex++;
    if(currentSongIndex >= songs.length ){
        currentSongIndex = 0;
    }
    loadSong(currentSongIndex)
})

backwardBtn.addEventListener('click', function(){
    currentSongIndex--;
    if(currentSongIndex < 0){
        currentSongIndex = songs.length -1;
    }
    loadSong(currentSongIndex)
})
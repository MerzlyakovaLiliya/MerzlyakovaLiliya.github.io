const tracks = [
  "бездомный король",
  "друзья и подруги",
  "одинокие слуги",
  "если я буду в средневековье...",
  "письмо",
  "дом",
  "проклятый кузнец"
];

let current = 0;
let playing = false;
const buttons = [...document.querySelectorAll(".track")];
const nowPlaying = document.querySelector("#nowPlaying");
const status = document.querySelector("#playerStatus");
const playButton = document.querySelector("#play");

function selectTrack(index) {
  current = (index + tracks.length) % tracks.length;
  buttons.forEach((button, i) => button.classList.toggle("active", i === current));
  nowPlaying.textContent = tracks[current];
  status.textContent = playing ? "сейчас играет · демо" : "демо-интерфейс";
}

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    selectTrack(index);
    playing = true;
    playButton.textContent = "Ⅱ";
    status.textContent = "сейчас играет · демо";
  });
});

playButton.addEventListener("click", () => {
  playing = !playing;
  playButton.textContent = playing ? "Ⅱ" : "▶";
  status.textContent = playing ? "сейчас играет · демо" : "демо-интерфейс";
});

document.querySelector("#prev").addEventListener("click", () => selectTrack(current - 1));
document.querySelector("#next").addEventListener("click", () => selectTrack(current + 1));

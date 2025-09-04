function times() {
  const hours = document.getElementById("hours");
  const menuts = document.getElementById("menuts");
  const seconds = document.getElementById("seconds");
  const dspley = document.getElementById("times");
  const time = new Date();

  hours.innerHTML = String(time.getHours()).padStart(2, "0");
  menuts.innerHTML = String(time.getMinutes()).padStart(2, "0");
  seconds.innerHTML = String(time.getSeconds()).padStart(2, "0");
}

setInterval(times, 1000);
let h = 0,
  m = 0,
  s = 0;
let timer = null;

function updateStopwatch() {
  s++;
  if (s === 60) {
    s = 0;
    m++;
  }
  if (m === 60) {
    m = 0;
    h++;
  }

  document.getElementById("times").innerText = `${String(h).padStart(
    2,
    "0"
  )}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function start() {
  if (!timer) {
    timer = setInterval(updateStopwatch, 1000);
  }
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  h = m = s = 0;
  document.getElementById("times").innerText = "00:00:00";
}

const redLight = document.getElementById('red');
const yellowLight = document.getElementById('yellow');
const greenLight = document.getElementById('green');
const btn = document.getElementById('nextBtn');

let currentState = 0;

function changeLight() {
  redLight.classList.remove('active-red');
  yellowLight.classList.remove('active-yellow');
  greenLight.classList.remove('active-green');
}

btn.addEventListener('click', () => {
  changeLight();

  if (currentState === 0) {
    redLight.classList.add('active-red');
    currentState = 1; // Наступним буде жовтий
  } else if (currentState === 1) {
    yellowLight.classList.add('active-yellow');
    currentState = 2; // Наступним буде зелений
  } else if (currentState === 2) {
    greenLight.classList.add('active-green');
    currentState = 0; // Повертаємось до червоного
  }
});

// Вмикаємо перший колір при завантаженні
redLight.classList.add('active-red');
currentState = 1;

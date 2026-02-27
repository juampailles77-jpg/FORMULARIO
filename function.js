//ejemplo
let nameInput = document.getElementById('nameInput');
let colorPicker = document.getElementById('colorPicker');
let displayname = document.getElementById('displayName');
let banner = document.querySelector('.banner');
let jobInput = document.getElementById('jobInput');
let displayJob = document.querySelector('.card p'); 
let fontPicker = document.getElementById('fontPicker');
let card = document.getElementById('profileCard');
let darkModeBtn = document.getElementById('darkModeBtn'); 

//actualizar el nombre a ingresar
nameInput.addEventListener('input',(e) =>{
displayname.textContent = e.target.value || "escribe tu nombre aquí";
});

//actualizar color de fondo
colorPicker.addEventListener('input',(e) =>{
banner.style.backgroundColor = e.target.value;
});

//cambia el cargo
jobInput.addEventListener('input', (e) => {
 displayJob.textContent = e.target.value || "Desarrollador Web";
});

//cambio de fuente
fontPicker.addEventListener('change', (e) => {
 card.style.fontFamily = e.target.value;
});

//modo oscuro
darkModeBtn.addEventListener('click', (e) => {
card.classList.toggle('dark-mode');
document.body.classList.toggle('dark-mode');
});
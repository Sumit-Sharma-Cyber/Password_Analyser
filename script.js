const passwordInput=document.getElementById('password');
const strengthBar=document.getElementById('strength-bar-fill');
const strengthText=document.getElementById('strength-text');
const generateBtn=document.getElementById('generate-btn');
const togglePassword=document.getElementById('toggle-password');
const icons=[document.getElementById('icon1'),document.getElementById('icon2'),document.getElementById('icon3'),document.getElementById('icon4')];

const face=document.getElementById('ai-face');
const mouth=document.getElementById('mouth');
const msg=document.getElementById('face-msg');
const leftEye=document.querySelector('.left-eye');
const rightEye=document.querySelector('.right-eye');

togglePassword.addEventListener('click',()=>{
    if(passwordInput.type==='password'){passwordInput.type='text'; togglePassword.classList.replace('fa-eye','fa-eye-slash');}
    else{passwordInput.type='password'; togglePassword.classList.replace('fa-eye-slash','fa-eye');}
});

passwordInput.addEventListener('input',updateStrength);
generateBtn.addEventListener('click',generatePassword);

function updateStrength(){
    const pwd=passwordInput.value; let strength=0;
    if(pwd.length>=8) strength++;
    if(/[A-Z]/.test(pwd)) strength++;
    if(/[0-9]/.test(pwd)) strength++;
    if(/[^A-Za-z0-9]/.test(pwd)) strength++;
    strengthBar.style.width=(strength*25)+'%';
    icons.forEach((icon,i)=>{if(i<strength) icon.classList.add('active'); else icon.classList.remove('active');});
    switch(strength){
        case 1: strengthText.textContent='Very Weak'; mouth.style.height='4px'; showMessage('Weak! Add numbers & symbols!'); break;
        case 2: strengthText.textContent='Weak'; mouth.style.height='6px'; showMessage('Medium! Can be stronger!'); break;
        case 3: strengthText.textContent='Medium'; mouth.style.height='8px'; showMessage('Good! Almost strong!'); break;
        case 4: strengthText.textContent='Strong'; mouth.style.height='10px'; showMessage('Awesome! Strong password!'); break;
        default: strengthText.textContent=''; mouth.style.height='6px'; showMessage('Enter a password to see my reaction!');
    }
    moveFaceToInput();
}

function generatePassword(){
    const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let pwd=''; for(let i=0;i<12;i++) pwd+=chars.charAt(Math.floor(Math.random()*chars.length));
    passwordInput.type='text'; passwordInput.value=pwd; updateStrength();
    setTimeout(()=>{passwordInput.type='password'; togglePassword.classList.replace('fa-eye-slash','fa-eye');},10000);
}

function moveFaceToInput(){
    const rect=passwordInput.getBoundingClientRect();
    const x=rect.left + rect.width/2 - 50;
    face.style.left=x+'px';
}

function showMessage(text){
    msg.textContent=text;
    msg.style.opacity=1;
    setTimeout(()=>{msg.style.opacity=0;},4000);
}

// Idle eye movement
setInterval(()=>{
    if(!passwordInput.value){
        leftEye.classList.add('idle');
        rightEye.classList.add('idle');
    } else{
        leftEye.classList.remove('idle');
        rightEye.classList.remove('idle');
    }
},500);

// Random tips when idle
const tips=["Use strong passwords!","Never share passwords!","Mix letters, numbers & symbols!","Long passwords are safer!"];
setInterval(()=>{
    if(!passwordInput.value) showMessage(tips[Math.floor(Math.random()*tips.length)]);
},7000);

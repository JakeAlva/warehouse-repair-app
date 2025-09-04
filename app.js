
// Fill repair height dropdown
const repairHeightSelect = document.getElementById('repairHeight');
for (let i=2; i<=16; i++) {
  let opt = document.createElement('option');
  opt.textContent = i + "’";
  repairHeightSelect.appendChild(opt);
}

const signupFields = document.getElementById('signupFields');
const toggleSignup = document.getElementById('toggleSignup');
const loginBtn = document.getElementById('loginBtn');
const loginCard = document.getElementById('loginCard');
const appCard = document.getElementById('appCard');

let signupMode = false;
toggleSignup.addEventListener('click', ()=>{
  signupMode = !signupMode;
  signupFields.classList.toggle('hidden', !signupMode);
  toggleSignup.textContent = signupMode ? "Back to Login" : "Create Account";
  loginBtn.textContent = signupMode ? "Sign Up" : "Login";
});

loginBtn.addEventListener('click', ()=>{
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  if(signupMode){
    const user = {
      firstName: document.getElementById('firstName').value,
      lastName: document.getElementById('lastName').value,
      phone: document.getElementById('phone').value,
      email, password
    };
    localStorage.setItem('user_'+email, JSON.stringify(user));
    alert("Account created. Please log in.");
    signupMode=false;
    signupFields.classList.add('hidden');
    toggleSignup.textContent = "Create Account";
    loginBtn.textContent = "Login";
  } else {
    const data = localStorage.getItem('user_'+email);
    if(!data){ alert("No account found."); return; }
    const user = JSON.parse(data);
    if(user.password!==password){ alert("Wrong password"); return; }
    loginCard.classList.add('hidden');
    appCard.classList.remove('hidden');
  }
});

document.getElementById('logoutBtn').addEventListener('click', ()=>{
  appCard.classList.add('hidden');
  loginCard.classList.remove('hidden');
});

// Struts toggle
document.getElementById('strutsNeeded').addEventListener('change',(e)=>{
  document.getElementById('strutDetails').classList.toggle('hidden', e.target.value!=="Yes");
});

let frameCount = 1;
let frames = [];
document.getElementById('saveFrame').addEventListener('click', ()=>{
  const frame = {
    frame: "Frame "+frameCount,
    depth: document.getElementById('depth').value,
    width: document.getElementById('width').value,
    strutSizes: document.getElementById('strutSizes').value,
    footplate: document.getElementById('footplate').value,
    strutHeights: document.getElementById('strutHeights').value,
    holePunch: document.getElementById('holePunch').value,
    color: document.getElementById('color').value,
    manufacturer: document.getElementById('manufacturer').value,
    damageLocation: document.getElementById('damageLocation').value,
    repairType: document.getElementById('repairType').value,
    repairHeight: document.getElementById('repairHeight').value,
    beamHeight: document.getElementById('beamHeight').value,
    strutsNeeded: document.getElementById('strutsNeeded').value,
    diagStruts: document.getElementById('diagStruts').value,
    horizStruts: document.getElementById('horizStruts').value
  };
  frames.push(frame);
  frameCount++;
  document.getElementById('frameTitle').textContent = "Frame " + frameCount;
  alert("Frame saved!");
});

document.getElementById('exportExcel').addEventListener('click', ()=>{
  if(frames.length===0){ alert("No frames saved"); return; }
  let csv = "Frame,Depth,Width,Strut Sizes,Footplate,Strut Heights,Hole Punch,Color,Manufacturer,Damage Location,Repair Type,Repair Height,Beam Level Height,Struts Needed,Diagonal Struts,Horizontal Struts\n";
  frames.forEach(f=>{
    csv += Object.values(f).join(",") + "\n";
  });
  const blob = new Blob([csv], {type:"text/csv"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href=url;
  a.download="frames.csv";
  a.click();
  URL.revokeObjectURL(url);
});

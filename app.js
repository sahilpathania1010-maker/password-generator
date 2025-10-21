const inputslider=document.querySelector(".slide");
const lengthdisplay=document.querySelector(".password-length");
const  copybtn=document.querySelector('.copy-button');
const generatepin=document.querySelector('.generate');
const allcheckbox=document.querySelectorAll('input[type=checkbox]');
const passworddisplay=document.querySelector('.password-gener');
const copytext=document.querySelector('.copied');
const indicator=document.querySelector('.strength');

let password="";
let passwordlen=10;
let checkcount=0;
handleslider()
function handleslider(){
    inputslider.value=passwordlen;
lengthdisplay.innerText = passwordlen;
const min=inputslider.min;
const max=inputslider.max;
inputslider.style.backgroundSize=(((passwordlen-min)*100)/(max-min))+"% 100%"
console.log((((passwordlen-min)*100)/(max-min)))
}
function randomint(max,min){
    return Math.floor(Math.random()*(max-min)+min);
}
function getrandominteger(){
    return randomint(9,0);
}
function getrandomchar(){
    return String.fromCharCode(randomint(123,97));
}
function getrandomcharupper(){
    return String.fromCharCode(randomint(91,65));
}
const s='!@#$%^&*(){}[]|\/?;:';
function getrandomsymbol(){
   return s.charAt(randomint(0,s.length));
}
function setindigator(color){
  indicator.style.backgroundColor=color;
}
setindigator('white');
async function copycontent(){
    try{
        await navigator.clipboard.writeText(passworddisplay.value);
        copytext.innerText='copied';
    }catch{
        copytext.innerText="failed";
    }
    copytext.classList.add("active");
    setTimeout(()=>{
        copytext.classList.remove("active")
    },2000);
}
inputslider.addEventListener('input',(e)=>{
  passwordlen=e.target.value;
  handleslider();
})

copybtn.addEventListener('click',()=>{
    if(passworddisplay.value){
    copycontent();
    }
})
function handelcheckbox(){
    checkcount=0;
    allcheckbox.forEach((checkbox)=>{
        if(checkbox.checked){
            checkcount++;
        }
    })
    if(passwordlen<checkcount){
        passwordlen=checkcount;
        handleslider();
    }
  
}
const includeupper=document.querySelector('.checkbox1');
const includelower=document.querySelector('.checkbox2');
const includenum=document.querySelector('.checkbox3');
const includesym=document.querySelector('.checkbox4');
function calstrength(){
  let upper=false;
  let lower=false;
  let nums=false;
  let symbols=false;
  if(includeupper.checked){
    upper=true;
  }
  if(includelower.checked){
    lower=true;
  }
  if(includenum.checked){
    nums=true;
  }
  if(includesym.checked){
    symbols=true;
  }
  
  if(upper && lower && nums && symbols){
    setindigator("rgba(255, 0, 0, 1)");
  } else if((upper && lower) || (upper && nums) ||(upper && symbols)){
   setindigator("rgba(22, 217, 93, 1)");
  }else{
    setindigator("rgba(209, 187, 47, 1)")
  }
}
generatepin.addEventListener('click',()=>{
    console.log('first');
    
    handelcheckbox();
   console.log(checkcount)
  if(checkcount<=0){
    return;
  }
  if(passwordlen<checkcount){
    passwordlen=checkcount;
    handleslider();
  }
  password="";
  let funcarr=[];
  if(includeupper.checked){
    funcarr.push(getrandomcharupper);
 
  }
  if(includelower.checked){
    funcarr.push(getrandomchar);
  }
  if(includenum.checked){
    funcarr.push(getrandominteger);
  }
  if(includesym.checked){
    funcarr.push(getrandomsymbol);
  }
  console.log(funcarr.length);
  for (let i = 0; i < funcarr.length; i++) {
  password += funcarr[i](); 
}

console.log(passwordlen-funcarr.length)
  for(let i=0;i<passwordlen-funcarr.length;i++){
    let rndinteger=randomint(funcarr.length,0);
   
    password=password+funcarr[rndinteger]();
  }
  passworddisplay.value=password;
   calstrength();
})


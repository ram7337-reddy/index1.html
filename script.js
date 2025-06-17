const form=document.getElementById("form");

const name=document.getElementById("uname");
console.dir(name);
const mail=document.getElementById("email");
const pass=document.getElementById("pass");
const capss=document.getElementById("cpass");

form.addEventListener('submit',(e)=>{
  
  e.preventDefault();
  validate()
})

function validate(){
  let namevalue=name.value.trim();
  let mailvalue=mail.value.trim();
  let passvalue=pass.value.trim();
  

  if(namevalue===""){
    seterrorr(uname,'must user')
  }
  else if(namevalue.length<3){
    seterrorr(uname,'min 3 c')
    
  }
  else{
       setsucess(uname)
    }


function seterrorr(input,message){
let parent=input.parentElement;
let small=parent.queryselector('small');
small.innerText=message
parent.classList.add('error')
parent.classList.remove('success')
}

function setsucess(input){
  let parent=input.parentElement;
  parent.classList.add('success')
  parent.classList.remove('error')
}

}


// first project
function allCount(event){
  
  var counts = document.getElementById("add").innerText
  switch(event){
    case 'inc':
      counts++;
      break;

    case 'dec':
      counts--;
      break;

    case 'res':
      counts = 0;
      break;
  }

  document.getElementById("add").innerText = counts;
}


//second project
function eofunction(event){
  var input = document.getElementById('input').value
  
  var para=document.getElementById("para");
  if(input== ""){
    para.innerText= "Enter Num"
    para.style.color= "white"
    para.style.backgroundColor= "black";
  }
  else if(input % 2 == 0){
    para.innerText="Even no"
    para.style.color= "white"
    para.style.backgroundColor= "green"
    para.style.border= "3px solid black"
    
    // show.style.color
  }
  else{
    para.innerText="Odd no"
    para.style.color= "white"
    para.style.backgroundColor= "red"
    para.style.border= "3px solid black"
  }
  // document.getElementById("param").innerText=input
}

function prime() {

  var inp = document.getElementById("inp").value;
  var result = document.getElementById("result");

  if (inp === "") {
    result.innerText = "Enter Num";
    result.style.color="white"
    result.style.backgroundColor="black"
    return;
  }
  
  if (inp <= 1) {
    result.innerText = "Please enter a valid number";
    result.style.color="white"
    result.style.backgroundColor="black"
    return;
  }
  
  else{
    result.innerText = "It is a PRIME Number";
  }

  for (var i = 2; i < inp; i++) {
    if (inp % i === 0) {
      result.innerText = "Not a Prime Num";
      return;
    }
  }
}

// third project
function show(event) {
  let eye =document.getElementById("eye")
  // let slasheye =document.getElementById("slasheye")
  let inp =document.getElementById("pass")
  if(inp.type == "password" ){
    inp.type="text"
    eye.classList="fa-solid fa-eye-slash"
  }
  else{
    inp.type="password"
    eye.classList="fa-solid fa-eye"
  }
}
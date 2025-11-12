var siginUpNameInput = document.getElementById("siginUpName");
var siginUpEmailInput = document.getElementById("siginUpEmail");
var siginUpPasswordInput = document.getElementById("siginUpPassword");
var loginEmailInput = document.getElementById("loginEmail");
var loginPasswordInput = document.getElementById("loginPassword");
var btnLogin = document.getElementById("btnLogin");
var btnSiginUp = document.getElementById("btnSiginUp");
var btnLogOut = document.getElementById("btnLogOut");

var userInfo;
if (localStorage.getItem("usersProfiles") == null) {
  userInfo = [];
} else {
  userInfo = JSON.parse(localStorage.getItem("usersProfiles"));
}

function addUser() {
  if (
    validationForm(siginUpEmailInput) &&
    validationForm(siginUpNameInput) &&
    validationForm(siginUpPasswordInput) &&
  isExist() == false

  )
     {
      var user = {
        name: siginUpNameInput.value,
        email: siginUpEmailInput.value,
        pssword: siginUpPasswordInput.value,
      };
      userInfo.push(user);
      localStorage.setItem("usersProfiles", JSON.stringify(userInfo));
      var succes = document.getElementById("succ");
      succes.classList.remove("d-none");
      document.getElementById("exist").classList.add("d-none");

     

    }
   
    
    
    
    
    else {
      // siginUpEmailInput.classList.remove('is-valid')
      // var tryAg = document.getElementById("tryAggain");
      // tryAg.classList.remove("d-none");
      succes.classList.add("d-none");
      // var tryAg = document.getElementById("tryAggain"); 
      // tryAg.classList.remove("d-none");
      
    }
}



btnSiginUp.addEventListener("click", function (e) {
  addUser();
});

function validationForm(element) {
  var regex = {
    siginUpName: /^[A-Z][a-zA-Z0-9_-]{2,19}(?:\s[A-Z][a-zA-Z]{1,19})?$/,
    siginUpEmail: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    siginUpPassword: /^[A-Za-z0-9]{5,12}$/,
  };
  if (regex[element.id].test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
    return true;
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    element.nextElementSibling.classList.remove("d-none");

    return false;
  }
}

function isExist() {
  for (var i = 0; i < userInfo.length; i++) {
    if (userInfo[i].email.toLowerCase() === siginUpEmailInput.value.toLowerCase()) {
      siginUpEmailInput.classList.remove('is-valid')
      siginUpEmailInput.classList.add('is-invalid')
      document.getElementById("exist").classList.remove("d-none");
      document.getElementById("succ").classList.add("d-none");
      //  var succes = document.getElementById("succ");
      // succes.classList.add("d-none");
      return true; 
    }
  }
  return false; 
}





function login(){
  worngMassage=document.getElementById('worngMassage');
  logsuccs=document.getElementById('logsuccs');



  if(loginEmailInput.value=='' || loginPasswordInput.value=='' ){
    logFill=document.getElementById('logFill');
    logFill.classList.remove('d-none')

    return false;
  }
  for(var i = 0; i < userInfo.length; i++){
    if(userInfo[i].email.toLowerCase()==loginEmailInput.value.toLowerCase()
    &&userInfo[i].pssword==loginPasswordInput.value
    )
    {
      localStorage.setItem('usernames',userInfo[i].name)
      btnLogin.setAttribute('href', 'home.html')
      logsuccs.classList.remove('d-none')
      logFill.classList.add('d-none')
      worngMassage.classList.add('d-none')

    }

    else{

      worngMassage.classList.remove('d-none')

    }

  }

}




function displayUser() {
var userName= localStorage.getItem('usernames');


  document.getElementById('loginUser').innerHTML = `Welcome ${userName}`;
}



function logout(){
  localStorage.removeItem('usernames')
}
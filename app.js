
var signUpButton = document.getElementById ('signUpFirst')


signUpButton.addEventListener('click' , function () {



var signUpName = document.getElementById('signUpName').value.trim();

var signUpEmail = document.getElementById('signUpEmail').value.trim();

var signUpPass = document.getElementById('signUpPass').value;

if (signUpName === '' || signUpEmail === '' || signUpPass === '' ) {


    
    swal.fire({
        icon : 'warning',
        text : 'fill all inputs',

    });

    return;

} else {

    
    var newUser = {
        userName : signUpName,
        userEmail : signUpEmail,
        userPass : signUpPass
    };
    
    
  var storedStringlist = localStorage.getItem('signUpData');
  
  var userList =[];

  if(storedStringlist) {
    userList = JSON.parse(storedStringlist);
  } else {

    userList = [];
  }

  userList.push(newUser)
    
    var convertTostring = JSON.stringify(userList);
    
    localStorage.setItem('signUpData', convertTostring);

swal.fire({
        icon : 'success',
        title : 'success',
        text : 'You have been signed Up and directing to login page in five seconds',
        timer : 5000,

    }).then (function () {

        document.getElementById('signUpName').value = '';

document.getElementById('signUpEmail').value = '';

document.getElementById('signUpPass').value = '';

        window.location.href = 'login.html'
    })

    
}
})



var loginButton = document.getElementById('loginNow');

loginButton.addEventListener ('click', function () {

var loginName = document.getElementById ('loginName').value.trim ();
var loginEmail = document.getElementById ('loginEmail').value.trim ();
var loginPass = document.getElementById ('loginPass').value;




if(loginEmail ===  ''  || loginPass === '') {
    swal.fire ({

        icon : 'error',
        title : 'Error',
        text : 'fill all the inputs',
          })
          return;
}



var lastStindgSaved = localStorage.getItem ('signUpData');


if(!lastStindgSaved) {
    swal.fire ({
        icon: 'warning',
        text : 'no user found',
    })
return;

}



var userReceved = JSON.parse (lastStindgSaved);

var authentic = null;

console.log(userReceved)


for(var i = 0; i < userReceved.length ; i ++) {

}



})
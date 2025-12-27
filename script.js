let passowrd = document.getElementById('password')
let confirm_password = document.getElementById('confirm-password')
let label = document.getElementById('confirm-label')
let phone = document.getElementById('phone')


function validatePassword(){
    if(passowrd.value != confirm_password.value){
        confirm_password.setCustomValidity("Passwords Don't Match");
        label.setAttribute('error', ' did not match');
    }else{
        confirm_password.setCustomValidity('');
        label.setAttribute('error', '');
    }
}

phone.addEventListener('input', function(e){
    let x = e.target.value.replace(/\D/g, '').match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
    

    if (!x[2]) {

        e.target.value = x[1];
    } else {
    
        e.target.value = `(${x[1]}) ${x[2]}` + (x[3] ? `-${x[3]}` : '');
    }
    })

passowrd.onchange = validatePassword;
confirm_password.onkeyup = validatePassword;
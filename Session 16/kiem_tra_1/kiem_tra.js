let user = {};

const form = document.getElementById("email");

const email = document.getElementById("email");

const password = document.getElementById("password");

const rePassword = document.getElementById("repassword");

const button = document.getElementById("button");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = email.value;
    const passwordInput = password.value;
    const repasswordInput = rePassword.value;

    const newInfor = {
        emailInput,
        passwordInput,
        repasswordInput
    };
    
    user.push(newInfor);

    email.value = "";
    password.value = "";
    rePassword.value = "";
});
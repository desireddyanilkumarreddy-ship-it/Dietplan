function validemail(){
    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("password").value.trim();
    let msg=document.getElementById("msg");
    if(email===""||password===""){
        msg.style.color="red";
        msg.innerText="Please Enter All Fields"
        return false;
    }
    let patteren=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(patteren.test(email)){
        localStorage.setItem("email",email);
        localStorage.setItem("password",password);
        msg.style.color="green";
        msg.innerText="Login Successfully";

        setTimeout(()=>{
        window.location.href="userlogin.html";
    },1500);
        return false;
    }
    else{
        msg.style.color="red";
        msg.innerText="Invalid Email";
        return false;
    }
}
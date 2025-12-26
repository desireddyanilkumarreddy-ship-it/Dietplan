function admincheck(event){
    event.preventDefault();
    let admins=[
        {email:"desireddyanilkumarreddy@gmail.com",password:"Anil@2008"},
        {email:"1234@gmail.com",password:"1234"},
        {email:"12345@gmail.com",password:"12345"}];

    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("password").value.trim();
    let msg=document.getElementById("msg");
    if(email===""||password===""){
        msg.style.color="red";
        msg.innerText="Please Enter All Fields";
        return false;
    }
    let found=false;
    for(let a of admins){
        if(a.email===email&&a.password===password){
            found=true;
            break;
        }
    }
    if(found){
        msg.style.color="green";
    msg.innerText="Login Successfully";
    setTimeout(()=>{
        window.location.href="AdminHome.html";
    },1000);
    return true;
    }
    else{
        msg.style.color="red";
        msg.innerText="Incorrect Email or Password";
        return false;
    }
    
}
function addAdmin(newEmail,newPassword){
    admins.push({email:newEmail,password:newPassword});
    alert("New Admin Added Successfully");
}
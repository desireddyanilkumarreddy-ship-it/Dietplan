function userinterface(){
    event.preventDefault();
    let fields=document.querySelectorAll(".text-box");
    let msg=document.getElementById("msg");
    let allFilled=true;
    for(let f of fields){
        if(f.value.trim()===""){
           allFilled=false;
            break;
        }
    }
        if(!allFilled){
            msg.style.color="red";
            msg.innerText="Please Enter All Fields";
            return false;
    }
    msg.style.color = "green";
    msg.innerText = "Entered Successfully";
    setTimeout(()=>{
         window.location.href="UserHome.html";
    },1000);
    return false;
}
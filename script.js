function givetime(){
    let localtime=new Date();
    return localtime.toLocaleTimeString();
}
function returntime(){
    document.getElementsByClassName("time")[0].textContent=givetime();
}
returntime();
setInterval(returntime,1000);
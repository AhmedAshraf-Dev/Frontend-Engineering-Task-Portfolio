let day=document.querySelector("#day")
let month=document.querySelector("#month")
let year=document.querySelector("#year")
let datenow=new Date().getTime();
let arrow=document.querySelector("span input")
let syear=document.querySelector(".years span")
let smonths=document.querySelector(".months span")
let sdays=document.querySelector(".days span")
arrow.onclick=function(){
    if(month.value.length>0&&year.value.length>0&&day.value.length>0){
    let dategave=new Date(`${month.value}/${day.value}/${year.value}`).getTime();
    let date= datenow - dategave;
    let years=Math.floor(date / (1000*60*60*24*365));
    let months=Math.floor(date%(1000*60*60*24*365) / (1000*60*60*24*30))
    let days=Math.floor(date%(1000*60*60*24*365/12) / (1000*60*60*24))
    years>=10?syear.innerHTML=years:syear.innerHTML=`0${years}`;
    days>=10?sdays.innerHTML=days:sdays.innerHTML=`0${days}`;
    months>=10?smonths.innerHTML=months:smonths.innerHTML=`0${months}`;
    }
    else{
        syear.innerHTML="00";
        smonths.innerHTML="00";
        sdays.innerHTML="00";
    }

}

let menu=document.querySelector(".img");
let close=document.querySelector(".close");
let list=document.querySelector(".itinfo")
menu.onclick=function(){
    list.style.cssText="display:flex !important";
}
close.onclick=function(){
    list.style.cssText="display:none !important";
}

let arr = [1, 10, 15, -2, -5, 0, "Z", "A", 8, -30, 5, "C"];
    let mog=0;
    let min=0;
    let newarr=[];
function getResult(arr) {
    arr.mapsurve(ele => {
        ele.toLowerCase();
    });
    arr.sort((a, b) => a - b);
    // arr.splice(" ")
     let string=[];
    console.log(arr)
    for(var i=0;i<arr.length;i++){
        if(typeof arr[i]=="string"){
            string+=arr[i].toUpperCase();
        }else if(arr[i]>=0){
            mog+=arr[i];
        }else{
            min++;
        }
    }
    newarr=[mog,min,string.sort()]
    console.log(newarr)
}
getResult(arr);
// Ouput
[39, 3, 'ACZ']
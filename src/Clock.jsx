
import React,{useState,useEffect}from 'react';
function Clock(){
    const[time,setTime]=useState(new Date());
useEffect((()=>{
    const intervalId=setInterval(()=>{
        setTime(new Date());
    },1000);
     return()=>{
            clearInterval(intervalId);
        }
}),[])

function clock(){
    let hour=time.getHours();
    let min=time.getMinutes();
    const sec=time.getSeconds();
    const meridian=hour>=12?"PM":"AM";
    hour=hour%12 ||12;
 
    return `${hour} : ${min}: ${sec} ${meridian}` 

}
function ab(number){
    return(number<10? "0":"")+number
}


    return(<>
  <div className='clock-container'>
    <div className="clock">
        <span>{clock()}</span>
    </div>
</div>
    
    </>);
}
export default Clock
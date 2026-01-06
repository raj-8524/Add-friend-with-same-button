let btn =document.querySelector('#add')
let h5 =document.querySelector('h5')
var flag =0

btn.addEventListener('click',()=>{
    if(flag==0){
    h5.innerHTML = 'Friend Added';
    h5.style.color ='green';
    btn.style.backgroundColor ='gray';
    btn.innerHTML ='Remove '
    flag = 1;
    }
    else{
        h5.innerHTML = 'strange';
    h5.style.color ='red';
    btn.style.backgroundColor =' cornflowerblue';
    btn.innerHTML ='Add Friend'
    flag =0;
   
    }
})

    

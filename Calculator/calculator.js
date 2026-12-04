const ButtonContainer=document.getElementById('container')
    const Button=document.getElementById('button')
    const numberSet=[1,2,3,4,5,6,7,8,9,0,"-","+","/","*"]
    let theInput=document.getElementById("input")
    const clear=document.getElementById("clear")

   theInput.value=localStorage.getItem("calcValue")||""
//    making each button and iterating each Button
   let theEmpty=""
    numberSet.forEach((number)=>{
    
       theEmpty +=`<button type="button" data-value="${number}">${number}</button>`  
    })
   ButtonContainer.innerHTML=theEmpty
//    display the button
   ButtonContainer.addEventListener("click",function(e){
   
  display(e)
   })
// calculate the input
Button.addEventListener("click",function(){
 calculate()
    })
    // clear the data
   
//    eventListener for the backspace key to delete the last value
   document.addEventListener('keydown',function(e){
    deleteSome(e)
   }) 

    clear.addEventListener("click",function(){
        cleardata()
    })
   function saveValue(){
    localStorage.setItem("calcValue",theInput.value)
   }
    
    function display(e){
        if(!e.target.dataset.value) return
        theInput.value +=e.target.dataset.value
        saveValue

    }
    function calculate(){
        try{
      const theEval=eval(theInput.value)
      input.value=theEval}
      catch(err){
        
        if(Infinity){
            input.value==""
        }
      }
      saveValue()
    }
    // delete the last value
    function deleteSome(e){
        if(e.key=="Backspace"){
           theInput.value=theInput.value.slice(0,-1)
        }
        saveValue()
    }
    // clear all the data
    function cleardata(){
        theInput.value=""
        localStorage.removeItem("calcValue")
    }
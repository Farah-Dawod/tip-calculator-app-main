const billInput=document.querySelector(".frist-inpt input")
const chooseTip=document.querySelectorAll(".chooseTip button")
const tipCustom=document.querySelector("#tipCustom")
const numOfPepole=document.querySelector(".sec-inpt input")
const jsTotalPerson=document.querySelector(".js-total-person")
const jsTipPerson=document.querySelector(".js-tip-person")
const btnReset=document.querySelector(".btnReset")
const msgp1=document.querySelector(".msg1 p")
const msgp2=document.querySelector(".msg2 p")
const msg1=document.querySelector(".msg1")
const msg2=document.querySelector(".msg2")
msg1.classList.remove("msg1")
msg2.classList.remove("msg2")

    function task(tipPercentage) {
         if(billInput.value===""||isNaN(billInput.value)||billInput.value<=0){
            billInput.classList.add("error")
        msg1.classList.add("msg1")
            msgp1.classList.remove("hide")
       return
       }else{
         billInput.classList.remove("error")
        msg1.classList.remove("msg1")
            msgp1.classList.add("hide")
       }
    
        const peopleCount=parseFloat(numOfPepole.value)
        const billCount=parseFloat(billInput.value)
       const tipCount= tipPercentage

        if(numOfPepole.value===""||isNaN(numOfPepole.value)||numOfPepole.value<=0){
            numOfPepole.classList.add("error")
            msg2.classList.add("msg2")
            msgp2.classList.remove("hide")
            return
        }else{
             numOfPepole.classList.remove("error")
            msg2.classList.remove("msg2")
            msgp2.classList.add("hide")
        }
        const TipAmount=(billCount*tipCount)/peopleCount
        const TipAmountFix=TipAmount.toFixed(2)

       const Total= (billCount/peopleCount)+tipCount
       const TotalFix= Total.toFixed(2)
       jsTipPerson.textContent=`$${TipAmountFix}`
       jsTotalPerson.textContent=`$${TotalFix}`
      console.log(Total)

        
 } 

chooseTip.forEach(function (e) {
    e.addEventListener("click",function () {
         const chooseTipValue=parseInt(e.textContent)/100
task(chooseTipValue)
})

})
tipCustom.addEventListener("input",function () {
    if(tipCustom.value===""||isNaN(tipCustom.value)||tipCustom.value<=0){
return
    }
    const customValue=parseFloat(tipCustom.value)/100
    
task(customValue)

})
// btnReset
btnReset.addEventListener("click",function () {
     billInput.classList.remove("error")
        msg1.classList.remove("msg1")
            msgp1.classList.add("hide")
 numOfPepole.classList.remove("error")
            msg2.classList.remove("msg2")
            msgp2.classList.add("hide")
    
    billInput.value=0
    numOfPepole.value=0
    tipCustom.value="Custom"
    jsTipPerson.textContent="$0.00"
    jsTotalPerson.textContent="$0.00"
})
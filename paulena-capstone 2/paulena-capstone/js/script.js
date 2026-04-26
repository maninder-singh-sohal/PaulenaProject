/* script.js 
   Author:
   Date:
*/


$(document).ready(function(){ // begin document.ready block

 const observer = new IntersectionObserver((entries)=>{
   entries.forEach((entry)=>{
      if(entry.isIntersecting){
         console.log(entry.target)
      }
   })
 }, {})


 const popupElements = document.querySelectorAll(".item 0")
 popupElements.forEach(el => observer.observe(el))


}); //end document.ready block

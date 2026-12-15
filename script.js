document.addEventListener("DOMContentLoaded",()=>{
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("navLinks");
 if(menuBtn&&nav)menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
 const opts=[...document.querySelectorAll("#quizOptions button")],feedback=document.getElementById("quizFeedback"),reset=document.getElementById("resetQuiz");
 function resetQuiz(){opts.forEach(b=>{b.disabled=false;b.classList.remove("correct","wrong")});if(feedback){feedback.textContent="";feedback.style.color=""}}
 opts.forEach(btn=>btn.addEventListener("click",()=>{opts.forEach(b=>{b.disabled=true;if(b.dataset.correct==="true")b.classList.add("correct")});if(btn.dataset.correct==="true"){feedback.textContent="Correct! Fundamental Rights are in Part III (Articles 12–35).";feedback.style.color="#0b9a68"}else{btn.classList.add("wrong");feedback.textContent="Not correct. Answer: B — Part III (Articles 12–35).";feedback.style.color="#d34c4c"}}));
 if(reset)reset.addEventListener("click",resetQuiz);
});
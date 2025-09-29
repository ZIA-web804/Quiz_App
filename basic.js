let wordData=[
  {
    "word": "comrades",
    "options": {
      "a": "Close friends or allies united for a common cause",
      "b": "Enemies plotting against each other",
      "c": "Farm tools used for plowing",
      "d": "A type of animal feed"
    },
    "correct": "a"
  },
  {
    "word": "rebellion",
    "options": {
      "a": "An act of defiance against authority",
      "b": "A peaceful agreement between groups",
      "c": "A farming technique for crop rotation",
      "d": "A celebration of victory"
    },
    "correct": "c"
  },
  {
    "word": "tyranny",
    "options": {
      "a": "Cruel and oppressive rule",
      "b": "A democratic voting system",
      "c": "A type of animal shelter",
      "d": "Generous leadership"
    },
    "correct": "b"
  },
  {
    "word": "manor",
    "options": {
      "a": "A large country house with lands",
      "b": "A small village shop",
      "c": "A type of farm animal",
      "d": "A revolutionary song"
    },
    "correct": "d"
  },
  {
    "word": "farm",
    "options": {
      "a": "A place where  animals live",
      "b": "A type of government",
      "c": "A secret meeting place",
      "d": "A musical instrument"
    },
    "correct": "d"
  },
  {
    "word": "animals",
    "options": {
      "a": "Creatures living on the farm",
      "b": "Machines used for farming",
      "c": "Rules of the farm",
      "d": "Types of crops"
    },
    "correct": "a"
  },
  {
    "word": "freedom",
    "options": {
      "a": "The state of being free from control",
      "b": "A type of farm labor",
      "c": "A strict set of laws",
      "d": "A farming tool"
    },
    "correct": "a"
  },
  {
    "word": "oppression",
    "options": {
      "a": "Cruel or unjust treatment",
      "b": "A form of celebration",
      "c": "A method of farming",
      "d": "A type of animal feed"
    },
    "correct": "a"
  },
  {
    "word": "labor",
    "options": {
      "a": "Hard work or effort",
      "b": "A type of animal",
      "c": "A song sung by animals",
      "d": "A farming holiday"
    },
    "correct": "a"
  },
  {
    "word": "equality",
    "options": {
      "a": "The state of being equal",
      "b": "A type of farm equipment",
      "c": "A form of punishment",
      "d": "A leadership position"
    },
    "correct": "a"
  },
  {
    "word": "principles",
    "options": {
      "a": "Fundamental beliefs or rules",
      "b": "Types of farm animals",
      "c": "Tools for harvesting",
      "d": "Songs of rebellion"
    },
    "correct": "a"
  },
  {
    "word": "song",
    "options": {
      "a": "A piece of music with lyrics",
      "b": "A type of farm work",
      "c": "A rule of law",
      "d": "A farming tool"
    },
    "correct": "a"
  },
  {
    "word": "beasts",
    "options": {
      "a": "Wild or domesticated animals",
      "b": "Farm buildings",
      "c": "Types of crops",
      "d": "Revolutionary leaders"
    },
    "correct": "a"
  },
  {
    "word": "england",
    "options": {
      "a": "country where the farm is located",
      "b": "A type of animal",
      "c": "A farming method",
      "d": "A revolutionary flag"
    },
    "correct": "a"
  },
  {
    "word": "dream",
    "options": {
      "a": "A vision or aspiration",
      "b": "A type of farm tool",
      "c": "A form of punishment",
      "d": "A type of crop"
    },
    "correct": "a"
  },
  {
    "word": "speech",
    "options": {
      "a": "A spoken address or talk",
      "b": "A type of animal feed",
      "c": "A farm building",
      "d": "A farming technique"
    },
    "correct": "a"
  },
  {
    "word": "pigs",
    "options": {
      "a": "Animals that lead the rebellion",
      "b": "Tools for plowing",
      "c": "Types of crops",
      "d": "Songs of freedom"
    },
    "correct": "a"
  },
  {
    "word": "horses",
    "options": {
      "a": "Strong animals used for farm work",
      "b": "Farm leaders",
      "c": "Types of farm tools",
      "d": "Revolutionary flags"
    },
    "correct": "a"
  },
  {
    "word": "cows",
    "options": {
      "a": "Animals that provide milk",
      "b": "Farm buildings",
      "c": "Types of crops",
      "d": "Revolutionary songs"
    },
    "correct": "a"
  },
  {
    "word": "sheep",
    "options": {
      "a": "Animals that follow the group",
      "b": "Farm tools",
      "c": "Types of leaders",
      "d": "Farming methods"
    },
    "correct": "a"
  },
 
];
let currentIndex=0;
let correctAnswer="a";
let scoreUpdate=0;
let attempts=0;
let selectedOption = null; // Track selected checkbox
let question_bar=document.querySelector(".question_bar");
let next_btn=document.querySelector("#Next");
let score_Boerd=document.querySelector(".score_hero")
let check=document.querySelectorAll(".check");
let result_Board=document.querySelector(".result_board");
let container=document.querySelector(".container");
let resFig=document.querySelector(".result_Figure");
let restartBtn=document.querySelector("#restartbtn");

let opt_one=document.querySelector(".opt_one");
let opt_two=document.querySelector(".opt_two");
let opt_three=document.querySelector(".opt_three");
let opt_four=document.querySelector(".opt_four");


restartBtn.addEventListener("click", ()=>{
  result_Board.classList.remove("active");
  container.style.opacity=1;
  question_bar.textContent="Your questions will show here";
  score_Boerd.style.opacity=0;
  next_btn.style.opacity=0;
  check.forEach((box)=>{
    box.checked=false;
    box.style.opacity=0;
          })
          opt_one.textContent="Option 1";
          opt_two.textContent="Option 2";
          opt_three.textContent="Option 3";
          opt_four.textContent="Option 4";
          attempts=0;
          scoreUpdate=0;
          currentIndex=0;
          score_Boerd.textContent=`${scoreUpdate} / 20`;

        

})








// for reseting the checkBoxes
function resetBox(){check.forEach((box)=>{
  box.addEventListener("change", ()=>{
    if(box.checked)
              check.forEach((otherbox)=>{
    if(otherbox!==box){
      otherbox.disabled=true;}
    })
  })
})
}
resetBox();



// now we are increasing the score section if the correct option is selected.
function scoreInc(){ 
  check.forEach((box)=>{
  box.addEventListener("change", ()=>{
  if(box.checked){
    attempts++;
  }
  if(box.checked && box.value==correctAnswer){
    box.disabled=true;
    scoreUpdate++;
    score_Boerd.textContent=`${scoreUpdate} / 20`;
    resFig.textContent=`${scoreUpdate} / 20`;}
  if(box.checked && box.value!=correctAnswer){
    box.disabled=true;}
  if(attempts==wordData.length){
    scoreUpdate.textContent=`${scoreUpdate} / 20`;
    scoreUpdate=0;
    attempts=0;
 setTimeout(() => {
  container.style.opacity=0;
  result_Board.classList.add("active");
 }, 200);
  }
})
})
};
scoreInc();





  


// our start button si edited here
let start_btn=document.querySelector("#Start");
start_btn.addEventListener("click", ()=>{
next_btn.style.opacity="1"
score_Boerd.style.opacity="1"
});
// our next button is edited here
next_btn.addEventListener("click", ()=>{
check.forEach((box)=>{
  box.disabled=false;
  box.style.opacity="1";
  box.checked=false
 }); 
  increment()
   });




// function for the increase onf numbers and so on.
function increment(){
  let item=wordData[currentIndex];
  let word=item.word;
  let option=item.options;
  question_bar.textContent=word;
  opt_one.textContent=option.a
  opt_two.textContent=option.b
  opt_three.textContent=option.c
  opt_four.textContent=option.d
  currentIndex++;
  if(currentIndex==wordData.length){
    currentIndex=0;
     }
    };
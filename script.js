// Steps to solve my problem
/* 
- Create a list of words
- Able to randomly pick a word from list 
- Create a phrase consisting of random words
- Display my phrase on the page
- Be able to connect the buttom to the creation of the phrase
*/



//-------------------------------------------------------------
// WORD BANK

const questionMark = [
    "?", "??", "???", "????"
];


const adjective = [
    "How did you remember to document your process? Did you enjoy it? Is it better if you enjoy the process?",
    "Does it make you feel better if I am happy while doing this? Does it matter? Do you pretend like it matters to you?",
    "Do you respond to the critiques? Do you smile? How is my smile? Does it seem natural?",
    "Is this enough documentation? Do you think my work is enough? Does this make it enough?",
    "Do you care about my work? Will you care more about my work if I care about it? Do you care about me? Will you follow me on Instagram?",
    "How do you present your work like that? Did you make multiple, or just one?",
    "Did you work consistently? Did you teach yourself to work consistently, or is it natural? Can you teach me?",
    "Did you actually do all that research? How did you have the time? Are you tired?",
    "Do you lie in your work? How did you make it so believable? Do you have to believe in what you make? Can it be for show?",
];

const articles = ["the", "a" ];

const punctuation = [".", "!", "..."];

//-------------------------------------------------------------
// GENERATING RANDOM PHRASE FOR ALL

const pickRandomWord = (listOfWords) => {
  const randomNumber = Math.floor(Math.random() * listOfWords.length);
  return listOfWords[randomNumber];
};

 
//-------------------------------------------------------------
// PHRASE STRUCTURES

//------ WOULD THIS BE BETTER/WORSE IF THIS WAS MORE/LESS ______? ------
const betterWorse = [
    "better", "worse"
];
const moreLess = [
    "more", "less"
];
const phrase1 = [
    "obviously finished", "professional", "conceptual", "outrageous", "Pinterest-y", "about myself", 
    "designerly", "funny", "polished", "philosophically inclined", "depressing", "desperate", "trendy", 
    "relatable", "structured", 
];
function generateRandomPhrase1() {
  return `${"Would this be "} ${pickRandomWord(betterWorse)} ${"if it was "} ${pickRandomWord(moreLess)} ${pickRandomWord(phrase1)}${pickRandomWord(questionMark)}`;
};


//------ I COULD/SHOULD HAVE _____ TOO, RIGHT? ------
const tooInstead = [
    "too", "instead"
];
const couldShould = [
    "could have", "should have"
];
const phrase2 = [
    "mounted this on the wall", "suspended this from the ceiling", "made a double book", "made a catalog", 
    "created an indexing system", "been more conceptual", "done a performance", "done something else entirely", 
    "done a motion graphic", "written a manifesto", "found a better way to install this", "tried a sans-serif",
    "kerned this too"
    
];
function generateRandomPhrase2() {
    return `${"I"} ${pickRandomWord(couldShould)} ${pickRandomWord(phrase2)}${", right"}${pickRandomWord(questionMark)}`;
};

//------ I ------
const wouldYou = [
    "Would", "Should", "Can", "Will", "Did", "Didn’t", "Shouldn’t", "Wouldn’t", "Couldn’t"
];
const thinkCare = [
    "think about", "care about", "like", "understand", "dislike", "hate", "love", "see", 
    "notice the details of", "approve of", "praise"
];
const things = [
    "Instagram feed", "Instagram post", "book", "demeanour", "display", "project", "concept", "vibe", "website", "efforts", 
];
function generateRandomPhrase3() {
    return `${pickRandomWord(wouldYou)} ${"you"} ${pickRandomWord(thinkCare)} ${"my"} ${pickRandomWord(things)}${pickRandomWord(questionMark)}`;
};

//------ ARE YOU _____? ------

const pleased = [
   "pleased", "mad at me", "impressed", "bored", "tired of this", "sick of this", "feeling the same?", "proud of your work?", "satisfied yet", "done", "disappointed", 
];
function generateRandomPhrase4() {
    return `${"Are you"} ${pickRandomWord(pleased)}${pickRandomWord(questionMark)}`;
};


//------ Would you like this if you saw someone else post it on _____? ------

const likeThis = [
   "like this", "find this interesting", "feel differently", "even notice this", "even care", "save this", "remember this", "roll your eyes", "laugh", "be less impressed", "be more impressed", "be impressed",  "be skeptical", "be more critical", "have more respect for this"
];
const someone = [
   "a stranger", "someone else", "a friend", "someone you know", "a designer you like", "a professional", "a studio", "dinamo"
];
const postThis = [
   "mention this in an article" ,"repost this on their story", "post this on Instagram", "post this on are.na", "post this on linkedin", "post this on r/typography", "put this in their portfolio", "repost this on their story"
];
function generateRandomPhrase5() {
    return `${"Would you"} ${pickRandomWord(likeThis)} ${"if you saw"} ${pickRandomWord(someone)} ${pickRandomWord(postThis)}${"?"} `;
};




//-------------------------------------------------------------
// CONNECTING TO VISUALS



function displayPhrase() {
    let phrase;
    const p = Math.ceil(Math.random()*5);
    phrase = eval('generateRandomPhrase'+p+'()')

    const headerElem = document.querySelector(".phrase");

    headerElem.innerText = phrase;
    
}

function listenToClicks() {
    const button = document.querySelector(".generate-phrase");

    button.addEventListener("click", displayPhrase);

}
listenToClicks();

// RANDOMIZING CIRCLED LETTERS ----------------------------------------
function randomizeLetters() {
    // let letter;
    // const p = Math.ceil(Math.random()*5);
    // letter = eval('.blurb-button'+p+'()')
    // const headerElem = document.querySelector(".phrase");
    // headerElem.innerText = letter;

    var items = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "Y",
        "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"
    ]
    var item = items[Math.floor(Math.random()*items.length)];

    var fullWidth = window.innerWidth;
    var fullHeight = window.innerHeight; 
    var item = items[Math.floor(Math.random()*items.length)];
    
    var elem = document.createElement("h1");
    elem.textContent = item;
    elem.style.position = "fixed";
    elem.style.zIndex = 1
    elem.style.left = Math.round(Math.random() * fullWidth) + "px";
    elem.style.top = Math.round(Math.random() * fullHeight) + "px";

    document.body.appendChild(elem);   
}

function listenToClicks2() {
    const button = document.querySelector(".generate-phrase");

    button.addEventListener("click", randomizeLetters);

}
listenToClicks2();
// $('#instagramPostBackground').click(displayPhrase);

//-------------------------------------------------------------
// RANDOMIZING DESIGN

// function displayFont(){
//     let fontType = [ "Times New Roman", "Helvetica", ];
//     let pickRandomFont = Math.floor(Math.random() * fontType.length);

//     const phraseFont = document.getElementById("instagramPostTextFrame");

//     phraseFont.style.fontFamily = fontType[pickRandomFont]
// };
// displayFont();
// $('.button').click(displayFont);
let count = 0
function displayCase(){
    let caseType = [ "uppercase", "lowercase"];
    let pickRandomCase = Math.floor(Math.random() * caseType.length);

    //make font size bigger with each click
    const phraseCase = document.getElementById("phraseTextFrame");
    count++
    phraseCase.style.textTransform = caseType[pickRandomCase]
    phraseCase.style.fontSize = 14 + count + "px"
    phraseCase.style.width = 30 + count/2 + "vw"
};
displayCase();
$('.button').click(displayCase);

function displayTextColor(){
    let typeColor = [  "#000000",];
    let pickRandomColor = Math.floor(Math.random() * typeColor.length);

    const textColor = document.getElementById("instagramPostTextFrameColors");

    textColor.style.color = typeColor[pickRandomColor]
};
displayTextColor();
$('.button').click(displayTextColor);

function displayBackgroundColor(){
    let typeColor = ["#976969", "#ff0909" ];
    let pickRandomColor = Math.floor(Math.random() * typeColor.length);

    var phrasebackgroundColor = document.getElementById("h1");

    phrasebackgroundColor.style.backgroundColor = typeColor[pickRandomColor];

};
displayBackgroundColor();
$('.button').click(displayBackgroundColor);


//-------------------------------------------------------------

//QuestionMark click to show Legend ----------------------------

// function showDescription(){
//     $('.blurb').toggleClass('hidden');
// }
// $('.blurb-button').click(showDescription);
// $('.blurb').click(showDescription);



// function showSidebar(){
//     $('.sidebar').toggleClass('hidden');
// }
// $('.process-button').click(showSidebar);




// OPEN/CLOSE SIDE BAR ----------------------------------------

function openNav() {
  let sidebar =  document.getElementById("sidebar")
  let buttonsContainer =  document.querySelector(".buttons-container-container")
  let header = document.querySelector(".header-container-container")

  sidebar.style.width= "50%";
  buttonsContainer.style.left= "50vw";
  buttonsContainer.style.width= "50vw";
  header.style.left = "50vw";
  header.style.width= "50vw";
  sidebar.style.padding = "40px";
  sidebar.style.borderRight = "2px dotted black";

  document.getElementById("main").style.marginLeft = "50%";
}

function closeNav() {
    let sidebar =  document.getElementById("sidebar")
    let buttonsContainer =  document.querySelector(".buttons-container-container")
    let header = document.querySelector(".header-container-container")

    buttonsContainer.style.left= "0vw";
    buttonsContainer.style.width= "100vw";
    header.style.left= "0vw";
    header.style.width= "100vw";
    sidebar.style.width= "0";
    sidebar.style.padding = "0";
    sidebar.style.borderRight = "0px dotted black";

    document.getElementById("main").style.marginLeft= "0";
}

function toggleNav(){
      let sidebar =  document.getElementById("sidebar")
      console.log(sidebar.style.width)
   if(parseInt(sidebar.style.width)){
    closeNav()
   }else {
    openNav()
   }
}

// BLURB ----------------------------------------



function toggleDescription() {
    const blurb = document.getElementById("blurb");
    blurb.style.visibility = blurb.style.visibility ===
        "visible"
        ? "hidden"
        : "visible";
}
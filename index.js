// var userInput = document.querySelector('.user-input');
// var botInput = document.querySelector('.bot-input');
// var botinterface = document.querySelector('.bot-inerface');
// var botcontent = document.querySelector('.bot-content');
// var form = document.querySelector('#form');
// var submitBtn = document.querySelector('.sumit-btn');
// var input = document.querySelector('.input');
// const id = new Date().getTime().toString();

// form.addEventListener('submit', function (e) {
// e.preventDefault();
// Creatlistitems()
// })

// function setBacktodefault() {
// input.value = ''
// }



// function Creatlistitems(text){
//   //iput value
//   var text = input.value
 
//   // check usertext is equal to true
//   if (text) {
//   // create element
//   var Elementuser = document.createElement('div');
//   var Elementbot = document.createElement('div');
 
//   // add class to the element
//   Elementbot.classList.add('bot-input');
//   Elementuser.classList.add('user-input');
//   Elementuser.innerText = text;
//   setTimeout(() => {
  
//     Elementbot.innerHTML = botanswer
//   }, 500);
//   // create id  
//   var atrr = document.createAttribute('data-id');
//   atrr.value = id;
//   // add element to my container
//   botcontent.appendChild(Elementuser)
//   botcontent.appendChild(Elementbot)
//   console.log(botcontent);
   
   
   
//   async function searchChatGPTOnWikipedia() {
//   const url = "https://en.wikipedia.org/w/api.php";
//   const params = new URLSearchParams({
//     action: "query",
//     list: "search",
//     srlimit: 20,
//     format: "json",
//     origin: "*",
//     srsearch:`${text}`
//   });

//   const response = await fetch(`${url}?${params.toString()}`, {
//     method: "GET"
//   });

//   if (!response.ok) {
//     throw new Error(`HTTP error! status: ${response.status}`);
//   }

//   const data = await response.json();
//   console.log(data);
//   return data;
// }

// // Use it
// searchChatGPTOnWikipedia()
//   .then(data => { var botanswer = 
//   data.query.search[0].snippet;
//   })
//   .catch(err => {
//     console.error("Error:", err);
//     Elementbot.innerHTML = err
//   });

   
   
   
   
   
   

//   let element = botcontent;
//   element.scrollTop = element.scrollHeight;
//   setBacktodefault()
//   }
// }




var form = document.querySelector('#form');
var input = document.querySelector('.input');
var botcontent = document.querySelector('.bot-content');
const id = new Date().getTime().toString();

form.addEventListener('submit', function (e) {
  e.preventDefault();
  createListItems();
});

function setBackToDefault() {
  input.value = '';
}

function createListItems() {
  var text = input.value.trim(); // clean input
  if (!text) return; // stop if empty

  // create user and bot message containers
  var ElementUser = document.createElement('div');
  var ElementBot = document.createElement('div');

  // assign classes
  ElementUser.classList.add('user-input');
  ElementBot.classList.add('bot-input');

  // set user text
  ElementUser.innerText = text;

  // temporary bot message while waiting
  ElementBot.innerHTML = 'Searching... 🔍';

  // add them to container
  botcontent.appendChild(ElementUser);
  botcontent.appendChild(ElementBot);

  // scroll down
  botcontent.scrollTop = botcontent.scrollHeight;

  // call async Wikipedia search
  searchChatGPTOnWikipedia(text)
    .then(data => {
      // get result safely
      if (data.query.search.length > 0) {
        ElementBot.innerHTML = data.query.search[0].snippet;
      } else {
        ElementBot.innerHTML = "No result found 😕";
      }
      botcontent.scrollTop = botcontent.scrollHeight;
    })
    .catch(err => {
      console.error("Error:", err);
      ElementBot.innerHTML = "Error fetching data 😢";
    });

  setBackToDefault();
}

async function searchChatGPTOnWikipedia(searchTerm) {
  const url = "https://en.wikipedia.org/w/api.php";
  const params = new URLSearchParams({
    action: "query",
    list: "search",
    srlimit: 1,
    format: "json",
    origin: "*",
    srsearch: searchTerm
  });

  const response = await fetch(`${url}?${params.toString()}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}
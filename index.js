// 🔹 What is DOM?

// 👉 DOM stands for Document Object Model.

// 👉 It is a programming interface that allows JavaScript to interact with HTML & CSS.

// 📌 In simple words:

// DOM = HTML page converted into objects

// 🔹 Why DOM is needed?

// Without DOM ❌

// JavaScript cannot access HTML

// With DOM ✅

// Change text

// Change styles

// Add / remove elements

// Handle events (click, keypress, etc.)


// Modifying HTML,CSS and JS (DOM Manipulation)

 // 1. Acessing DOM :- These are ways to access the DOM.

 //a. Window.document :- whit this we will be able to access all the window
       //properties,window itself is an object 

    console.log(window);
    console.log(window.document);

  // b. document :- it is a global object that represents the entire HTML documents.
                     // through this, we can access any element and notify it.
    console.log(document);

function submitForm() {
    const inputs = document.getElementsByClassName("requi");

    for (let input of inputs) {
        if (input.value === "") {
            alert("Please fill all fields");
            return;
        }
    }

    alert("Form submitted successfully");
}


// // 2. DOM :- Selection Method :- DOM provides method to select elements from the HTML so we can read or modify them.
   
//    // a. single element selection :- this will select only one element (the first match)

//     // I. document.getElementbyId("id") :- select an element by its unique id.

        console.log(document.getElementById("title"));

        let container = document.getElementById("container");
        console.log(container);

        const heading = document.getElementById("title");
        console.log(heading);
        console.log(heading.textContent); 

//          // II.document.qureySelector("selector") :- selects the first element matching a CSS selector (id,class,tag),etc..

        const para = document.querySelector(".text");
        console.log(para);
        console.log(para.textContent);

         // In case of no match found it returns (null).

        const dummy = document.querySelector("#id");
        console.log(dummy);
    
//      // b. Multiple element selection :- selects mulitiple elements matching the criteria.
    
//          // I. document.getElementByclassName("className") :- select elements by its className.

        const text = document.getElementsByClassName("text");
        console.log(text);
        console.log(text.length);
        // console.log(text[0].textContent);
        // console.log(text[1].textContent);

//          // II. document.getElementsByTagName("tagname") :- selects elements by its tag name

        const p = document.getElementsByTagName("p");
        console.log(p);
        console.log(p.length);
        // console.log(p[0].textContent);
        // console.log(p[1].textContent);

//       // III. document.getElementByQuerySelectorAll("selector") :- Selects all the elements matching a CSS selectors (id,class,tag)etc
      
        const paralist = document.querySelectorAll(".text");
        console.log(paralist);
        console.log(paralist.length);
        // console.log(paralist[0].textContent);
        // console.log(paralist[1].textContent);

//  // 3.Traversting the DOM :- once you select the elements,you can travel around the DOM using properties like :-

    // a. ParentNode,ParentElement :- Go up the tree.
    // b. childNode,childern,firstChild,LastChild :- Go down the tree.
    // c. nextSiblings,PreviousSiblings :- go sideways.
   
    const heading1 = document.getElementById("title");

//      // parentNode :- this returns the parent node (like :- elements,text,comments,etc..)

    console.log(heading1.parentNode);
    
      // parentElement :- Returns the parent only if its an element,if not then null.

     console.log(heading1.parentElement);

     const container1 = document .getElementById("container")

//       // childNodes :- Return all child nodes, including text nodes (like whitespaces,line breaks).

     console.log(container.childNodes);

      // Children: Returns only element nodes.

     console.log(container.children);
     //  firstChild: Returns the first child node, including text nodes.

     console.log(container.firstChild);

     //  // firstElementChild: Returns only the first child that is an element nodes.

     console.log(container.firstElementChild);

     //  //lastChild: Returns the last child node, including text nodes.

     console.log(container.lastChild);

     const para1= document.querySelector(".text");

// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------//

  // nextSibling: Returns the next sibling node, including text nodes and comment.

    console.log(para1.nextSibling);

    // nextElementSibling: Returns only the next sibling that is an element nodes.

    console.log(para1.nextElementSibling);

    const  para2= document.querySelectorAll(".text")[1];

//     // previousSibling: Returns the previous sibling node, including text nodes and comments.

    console.log(para2.previousSibling);

//     // previousElementSibling: Returns only the previous sibling that is an element nodes.

    console.log(para2.previousElementSibling);

// // // 4. DOM Manipulation:-

// //   // A. Changing Content :- Changing DOM (you Can change the text or HTML of an elements).

// //   // I.elements.textContent :- It can get or set the context of an element  => it  inculdes hidden text  ( like <span style="disply:none">)
// //                               // => it does not parse HTML tags.

   const box = document.getElementById("box");
   console.log(box);
   console.log("using textcontext :- ", box.textContent);
   box.textContent="new world hello javascript";
   console.log(box.textContent);

// //    // II.element.InnerText :- similiar to textcontorls,but exclude the hidden text => Takes CSS style into consideration (like display:none).

   console.log("using textContent :-",box.innerText);
   box.innerText="using innertext";
   console.log(box.innerText);

//    // III. element.InnerHTML :- gets or set the HTML context of an element . => and renders HTML tags.

   console.log("using innerHtml :- ", box.innerHTML);
   box.innerHTML = "<p>hello world </p> content";
   console.log(box.innerHTML);

// //    // B. Changing Attributes :-

// 🔹 What are Attributes?

// 👉 Attributes give extra information about an HTML element.

// 🔹 What is a Tag?

// 👉 Tag is the keyword written inside angle brackets < >.

// 📌 Tags are used to define HTML structure.

// 🔹 What is an Element?

// 👉 Element = Tag + Content + Attributes (if any)

// //    // I.element.setSttributes(attr,value) :- sets a new attributes or updates the exixting one.

   const pic = document.getElementById("pic");
    pic.setAttribute ("src","fb.jpg");
    pic.setAttribute("alt","facebook");
    pic.setAttribute("id","newID");
    console.log(pic);

// //     // II.element.getAttribute(attr) :- Returns the value of that special attribute.

    console.log(pic.getAttribute("src"));
    console.log(pic.getAttribute("width"));
    console.log(pic.getAttribute("height"));

// //     // III.element.removeAttribute(attr) :- removes the special attribute.

    pic.removeAttribute("height");
    console.log(pic.getAttribute("height"));

// //     // c. Changing Styles:

// //     // element.style.property: You can directly modify inline CSS using .style object. =>Use camelCase for property (e.g. backgroundColor,fontSize).

//     const box1= document.getElementById("box");
    console.log(box1.style);
    box1.style.color = "blue";
    box1.style.backgroundColor = "lightgreen";
    box1.style.border = "2px solid black";
    console.log(box1.style);
    
//     // alternativety :- 

    const obj = {
      color:"blue",
      backgroundColorColor:"lighgreen",
      border:"2px solid black"
    };
    

    Object.assign(box1.style,obj);
    console.log(box1.style);
   
// //     // D. Adding/Removing Classes :- 

// //     // I.element.classList.add("className") :- add a class to the element.

    let box2 = document.getElementById("box");
    box2.classList.add("tom");
    // box2.classList.add("box-box");
    console.log(box2);

// //     // II.element.classList.remove("className") :- remove the class.

    box2.classList.remove("tom");
    console.log(box2);

// //     // III.element.classList.toggle("className") :- Adds the class if the class doesn't exixt,and removes the class if it already exixts,
// //     // => this is useful when you want to create something like dark node and light node.

    box2.classList.toggle("dark-node");
    box2.classList.toggle("light-mode");
    console.log(box2);

// // // 5. Creating and Removing Element :- DOM allows you to create,insert,remove and replace element dynamically.

// //    // I.document.createElement("tagName") :- create a new element (not yet present in the DOM)

   const newPara = document.createElement("p");
   newPara.textContent = "this is a new paragraph";
//    console.log(newPara);

// //    // II.  element.appendChild(child) :- adds the new child at the end of the parent element.

   const div =  document.getElementById("title"); 
   div.appendChild(newPara);

 
  // III. element.insertBefore(newElement,existingChild) :- insert newElement before existingChild in a parent.

  const existingChild = document.querySelector("text");
    const h2 = document.createElement("h2");
    h2.textContent = "This is good";
    div.insertBefore = (h2,existingChild);
    

// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------//
   // iv :- elements.remeoveChlid(child) :- Removes a child node from the parent.
//   const div = document.getElementById("remove");
//   if(div) div.removeChild(h2);


//    // element.replaceChild(newChild,oldChild) :- replace an exising child.

   const span = document.createElement("span");
   span.textContent = "this is will replace old paragraph";
   div.replaceChild(span,newPara);
 
// // Event Method :-

// 📝 Interview One-Line Answer

// Event methods in JavaScript are used to handle user actions like click, key press, 

// or form submit by executing a function when the event occurs.

// 🔑 Interview-Ready One Line

// Event listeners in JavaScript listen to user actions like mouse, keyboard, form, window, 

// and touch events using addEventListener().

//---------------------
//   // I. addEventListener("event",calback) :- attaches a listener to an element for an event.

   const btn = document.getElementById("btn");

    btn.addEventListener("click", function () {
        alert("button clicked");
        console.log("button Clicked");
        });

        const btn1 = document.getElementById("btn");
        function hai() {
            alert("button clicked");
            console.log("button clicked");
        }

//         btn1.addEventListener("click",hai);

//         // II.removeEventListener("event,calback"):- removes a previously attached event listener. => it cannot remove unnamed events. => you must use a name function (not anonymous) to tremove it.

        btn1.removeEventListener("click",hai);

//         // III.event.target :- it points out the element that triggered the event.

        btn1.addEventListener("click",function (Event) {
            console.log("clicked element is ",Event.target)
        });
// // form Events

//         // I. event.preventDefault() :- 

// 🧠 Why do we need preventDefault()?

// preventDefault() is a JavaScript method used to

// 👉 stop the browser’s default action for an event.

// Browser default actions:

// <form> → page refresh

// <a> → another page open

// Right click → context menu

// Submit → reload

// இவையெல்லாம் stop பண்ண வேண்டும்னா 👉 preventDefault()

        const form = document.getElementById("form");
         form.addEventListener("submit",function(e){
            e.preventDefault();  // preventDefault() என்பது browser-ன் default behavior-ஐ நிறுத்த பயன்படும் method.
            console.log("form submitted successful.");
         }); 

//          // II. input.value :- read the input values (we can get set the current value of an input element using.value).
         email.value = "sriprakash@gmail.com";
         console.log( "default email value :-" ,email.value);

         age.value = "12";
         console.log("default password value :-",age.value)

        // III.input :- Fires every time the input is changed.
        email.addEventListener("input",function () {
            console.log("typing",email.value);
        });

        age.addEventListener("input", () => {
            console.log("typing",age.value);
        });
        
//         // Iv. change :- fires up when input loses focus and the value is changed.
//         email.addEventListener("change",function () {
//             console.log("email changed",email.value); //e.target.value
//         });

//         // v.focus :-

        age.addEventListener("focus",function(){
        console.log("age input focused")
        });

        // VI.blur :- fires up when them input field of out of focus.
        email.addEventListener("blur",function () {
            console.log("user left email field");
            alert`do not leave the tab`;
        });
        age.addEventListener("blur",function () {
            console.log("blur",age.value);
            alert`do not leave the tab`;
        });

// // form alert :-

form.addEventListener('submit',function (e) {
    e.preventDefault();
    const email = form.elements["email"].value;
    const name = form.elements["name"].value;
    alert(`hello ${name},we will contact you soon at ${email}.`);
    console.log(`hello ${name}, we will contact you soon at ${email}.`);
});


// Mouse events:

// Mouse events are JavaScript events that occur when the user interacts with the mouse, 

// such as clicking, moving, or hovering over elements.

const div1= document.getElementById("mouse");

// Mouse click: It is similar to mouse down.
div1.addEventListener("click", ()=>{
    console.log("Mouse button clicked ");
});

// Mouse down:

div1.addEventListener("mousedown",()=>{
    console.log("Mouse clicked the div");
    
});

// Mouse up: Gets triggered when the mouse button is released.

div1.addEventListener("mouseup",()=>{
    console.log("Mouse in up on the div");
    
});


// // Mouse over: Get triggered when has entered the div.

div1.addEventListener("mouseover",()=>{
    console.log("Mouse is over the div");
    
});

// Mouse enter: It is similar to mouse over

div1.addEventListener("mouseenter",()=>{
    console.log("Mouse entered the div");
    
});

// Mouse out: gets triggered when mouse has left the div.

div1.addEventListener("mouseout",()=>{
    console.log("Mouse is outside the div");
    
});

// Mouse leave: It is similar to mouse out.

div1.addEventListener("mouseleave",()=>{
    console.log("Mouse left the div");
    
});

//Mouse move: Gets triggered when mouse is moving inside the div.

div1.addEventListener("mousemove",()=>{
    console.log("Mouse is moving the div");
    
});



// // keyboard evenets (task) :-

document.addEventListener('keydown',function (event) {
    console.log("keydown:" + event.key);
});

document.addEventListener('keyup',function (event) {
    console.log("keyup" + event.key);
});

document.addEventListener('keypress',function (event) {
  console.log("keypress"+ event.key);
});

// SetInterval And SetTimeOut :-
setTimeOut(CalBack,delayTime);

setTimeout (function () {
    console.log('this will print after 10 seconds');
},5000);


// setInterval :-

setInterval ( () => {
    console.log("This will printed after every 5 seconds.")
},5000);

let count = 0;
const timer = setInterval( function () {
    count++;
    console.log(("count :",count))

    if (count ===10) {
        alert('timer out')
        setInterval(timer);
    }
},1000);


// What is event bubling,capturing and delegation ?

// 1.Event Bubling  An event starts from the target element and then bubbles up to its parent elements.

// 🔹 1️⃣ Event Bubbling (Bottom → Top) 🔼

// 👉 Event Bubbling means:

// Event child element-ல start ஆகி parent-க்கு போகும்


const outer = document.getElementById("grandfather");
outer.addEventListener('click', () => {
    console.log("outer div is clicked")
});

const middle = document.getElementById("parent");
middle.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log("middle div is clicked")
});

const inner = document.getElementById("child");
inner.addEventListener('click', () => {
    console.log("iner div is clicked")
});


// 2. Event Capturing :- An event starts from the root (document) and goes down to the target element.

// 🔹 2️⃣ Event Capturing (Top → Bottom) 🔽

// 👉 Event Capturing means:

// Event parent-ல start ஆகி child-க்கு போகும்:

// why use capture?:-

// capture: true lets you handle events in the capturing phase, before they reach the target, 

// allowing early interception and control.


const outer1 = document.getElementById("grandfather");
outer1.addEventListener('click', function (e) {
    console.log("outer1 is clicked");
},
{capture: true}
);
const middle1 = document.getElementById("parent");
middle1.addEventListener('click', function (e) {
    console.log("middle1 is clicked");
},
{capture: true}
);
const inner1 = document.getElementById("chlid");
middle1.addEventListener('click', function (e) {
    console.log("inner1 is clicked");
},
{capture: true}
);

// event deligation  :-

//We attach one event listener to a parent, instead of multiple listeners to child elements.

// Event Delegation :- 
// 1. when you have many similiar elements 
// 2. when we are adding / removing elements dynamically

const one = document.getElementById("one");
one.addEventListener ('click',() => {
    console.log("item 1 is clicked")
})
const two = document.getElementById("two");
one.addEventListener ('click',() => {
    console.log("item 2 is clicked")
})
const three = document.getElementById("three");
one.addEventListener ('click',() => {
    console.log("item 3 is clicked")
})

const ul = document.getElementById("list");
ul.addEventListener('click',(e)=>{
    if (e.target.tagName == "LI")
        console.log('clicked',e.target.textContent);
});

const newItem  = document.createElement("li");
newItem.textContent = 1
ul.appendChild(newItem);
console.log(typeof newItem);

// task :-

let count1 = 0;
const list = document.getElementById("list")
let uls = document.createElement("ul");
const timer1 = setInterval( function () {
    count++;
    console.log("count",ul)
},5000);
ul.textContent = "this is ul tag";
document.body.appendChild(ul);


for (let i = 0; i < 5; i++) {
   let li = document.createElement("li");
   li.textContent = i;
   ul.appendChild(li);
   clearInterval('interval')
}

let item = 1;
const interval = setInterval(()=>{
    const li = document.createElement("li");
    li.textContent = `you have ${item} message box`
    list.appendChlid()
},5000)

// let input = document.getElementById("text");
// const output = document.getElementById("output");

// input.addEventListener("change", () => {
//     const name = input.value;
//     output.textContent = "hm...";
//     setInterval(() =>{
//         output.textContent = `hello, ${name}`;
//     },5000);
// });

// let input = document.getElementById("list");
// const output = document.getElementById("output");

// input.addEventListener("value",() => {
//    const self = input.value;
// output.textContent = "hm...";
// setInterval( () => {
//    output.textContent = `hello ${self}`;
// },5000)

// });

// printing Objects using setInterval :-

const person1 = {
    name: "sri prakash",
    age:25,
    city:"ooty",
    profession : "Develeper",
    school: "govt",
};

const input = document.getElementById("input");

const entries = Object.entries(person);
let idx = 0;

// const interval = setInterval( () => {
//     if(idx >=entries.length){
//         clearInterval(interval);
//         return;
//     }
// const [key,value] = entries[idx]; // destructuring

// const p = document.createElement("p");
// p.textContent = `${key}: ${value}`;
// input.appendChild(p);

// console.log(`${key}:${value}`);
// idx ++;

// },5000);

// object destructuring ("key"); property ("key")

const person = {name:"sri",age:14,school:"govt"}
const {name,age,school} = person;

const{name:fullname,age:years,school:college,phone1=86766655} = person
    
 const {phone=8667855461} = person

console.log(fullname);
console.log(years);
console.log(fullname);
console.log(phone);   
    
// array destructuring properties ("index")

const value = ["sri prakash",20,"govt"];
console.log(typeof 20);

const [first,second,third,four="mango",five="sehwag"] = value

console.log(value[0]);
for (let l = 0; l < value.length; l++) {
    console.log(l);
}

console.log(value[0])
console.log(first);
console.log(five);


// throttleing and  Debouncing:-

// 1. Debounce :- it is a technique which makes sure that a function is only called after 
// a certain delay,and only once after the user stops triggering the event.

// waits X-ms after the last event before running the function.

// most common cases are :- 
// a. serach boxes.
// b. resizing events.
// c.auto-saving after typing.

function debounce(fn, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
       sehwag = setTimeout(() => fn.apply(this, args), delay);
    };
}

const resultBox = document.getElementById("result");

function search(e) {
    resultBox.textContent = `searching for : ${e.target.value}`;
}

const debounceSearch = debounce(search);
document.getElementById("search").addEventListener("input", debounceSearch,2000);

// // 2. throttle :- it ensures a function is only called once every X-ms ,no matter how many times the event fires.

// // common uses :-
// // 1.scroll events
// // 2.window resize.
// // 3.button spam prevention.

function throttle(fn,limits) {
    let prevoiusTime = 0;
    return function(...args){
        let currentTime = Date.now();

        if (currentTime - prevoiusTime >=limits){
            prevoiusTime = currentTime;
            fn.apply(this,args);
        }
    };
}

function onScroll(){
      let output = text;
   for (let i = 0; i < 20; i++) {
    const element = onScroll[i];
    console.log(element+output);
   }
     let sehwag = document.getElementById("scroll")
     let now = new Date().toDateString();
    sehwag.textContent = "scroll event at " + now;
  
    console.log("scroll event at ",new Date().toLocaleString());
}



// window.addEventListener("scroll",throttle(onScroll,1000));

// window.addEventListener("scroll",throttleScroll) :-

// asynochronomus code :- 

// 1. calback :- callbackFunction :-

function fetchData(callback) {
    setTimeout(() =>{
        console.log("data fetched");
        callback();
       },1000);
}


function displayData() {
    console.log("Display data...");
}

// fetchData(displayData);

// // 2. promises :-  (constructor function) :-

function fetchData() {
    return new Promise((res,rej) => {
        setTimeout(()=>{
            console.log = true;
            
            if (success) res("data loaded successfull");
            else rej("error loaded data")
        },2000)
    });
}

fetch()
.then((data) => console.log(data))
.catch((err) => console.log(err))
.finally()

//example :-

function fetchData2(url){
    return new Promise((resolve,reject)=>{
        fetch(url)
        .then((response)=>{
            if(!response.ok){
                throw new Error("Network response was not ok");
            }
            return response.json(); // assuming the response is in JSON format
        })
        .then((data)=>resolve(data))
        .catch((error)=>reject(error));
    });
}

const apiUrl="https://jsonplaceholder.typicode.com/todos/1";

fetchData2(apiUrl)
.then((data)=>{
    console.log("Data fetched:",data);
    
})
.catch((error)=>{
    console.log("Error fetching data:",error);

});


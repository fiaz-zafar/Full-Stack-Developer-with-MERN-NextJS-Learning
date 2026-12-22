// import { StrictMode } from 'react'
import React from 'react'
import ReactDOM from 'react-dom/client'
// import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'

//react day 0

//Declarative and structured#

//create element
const heading = React.createElement("h1",{id: "heading"},"hello")
const head = ReactDOM.createRoot(document.getElementById("heading"))
head.render(heading);


// createRoot(document.getElementById('root')).render(
//   // <StrictMode>
//   //   <App />
//   // </StrictMode>,
//   <h1>React learning</h1>
// )

const head1 = React.createElement(
  "h1",
  {
    id: "heading"
  },
  "hello world"
);
console.log(head1);
const root = ReactDOM.createRoot(
  document.getElementById("root")
);
root.render(head1);

const head2 = React.createElement(
  "h2",
  {
    id : "head2"
  },
  "cgc"
);
console.log(head2);
const root1 = ReactDOM.createRoot(
  document.getElementById("root")
);
console.log(root);
root1.render(head2)

//if we put 2 context in 1 root , it choose to show only the new version of the roots context

//Creating Nested Structures

//Example 1

// const pA = React.createElement("div",{id:"parent"},
//   React.createElement("div",{id : "child"},
//     React.createElement("h1",{},"Nested!")
//   )
// )
// const parent = ReactDOM.createRoot(document.getElementById("parent"))
// parent.render(pA)

//Example 2

// 1. Invalid HTML structure: By official HTML rules, a <p> (paragraph) tag can only contain inline text or inline elements (like <span> or <a>). It cannot contain block-level elements like <h3> or another <p>.

// 2. Browser auto-correction: When React renders that into the browser, the browser silently splits and rearranges the tags to fix the invalid HTML—turning <p><h3>...</h3></p> into <p></p><h3>...</h3><p></p>.

// 3. Why React warns you: Because the browser changed the actual DOM tree behind React's back, React's internal Virtual DOM no longer matches what is on the screen (especially during hydration, when React attaches to pre-rendered HTML). React flags this in the console with a warning like Warning: validateDOMNesting(...): <h3> cannot appear as a descendant of <p>.

// How to avoid it

// • Use "div" instead of "p" as your outer wrapper whenever you are grouping headings, lists, or multiple paragraphs together.
// • Keep "p" strictly for single blocks of plain text.
const kid1 = React.createElement("div",{id:"child"},
  React.createElement("h3",{id:"kid"},
    React.createElement("p",{id : "text"},"para head para"))
  )

const k = ReactDOM.createRoot(document.getElementById("child"))
k.render(kid1);

//Handing Sibling

//challenge : how to create multiple children?
//sol : pass an array as children

const sibling = React.createElement("div",{id : "sibling"},[
  React.createElement("h1",{},"first"),
  React.createElement("h2",{},"Second")
]);
const child = ReactDOM.createRoot(document.getElementById("sibling"));
child.render(sibling)

// todo: instead of direct content in li, use <a> to store content in li
// <li> <a>Home Page</a> </li>

let li1 = React.createElement("li",{id : "home" , className : "child"}, "home page");
let li2 = React.createElement("li",{id : "contact", className : "child"},"Contact Us");
let li3 = React.createElement("li",{id : "about",className: "child"},"About Us");
//this code will not work if there is extra trailing space, example : "ul "
const ul = React.createElement("ul", {id : "parent"},[li1,li2,li3]);
let rooot = ReactDOM.createRoot(document.querySelector("#root"));
rooot.render(ul)

//REACT DAY 1

//standard Arrow function 
const Title = () => {
  return <h1 className='head'>welcome to cgc</h1>
};

//Shorthand (Implicit Return)
const Button = () => <button>click me</button>;
// Because <Button> inside the return statement is capitalized, Button is calling itself recursively, which will crash your browser tab with a "Maximum call stack size exceeded" error as soon as you try to render <Button />. Keep the inner HTML tag lowercase (<button>) In React, capitalized tags refer to custom components, meaning Button is rendering itself forever


//Rendering Components
const root3 = ReactDOM.createRoot(
  document.getElementById("root")
)
//Rendering a function Component
root3.render(<Title />)

//Component Compositions
const Start = () => <h1>React Masterclass</h1>;
// (Header): Uses parentheses (...) instead of curly braces {...} to implicitly return multiple lines of JSX.

// Implicit return means an arrow function automatically returns a value without needing the return keyword or {} curly braces—and wrapping JSX in (...) parentheses lets you spread that single returned block cleanly across multiple lines.

// (<Title />): This is Component Composition—placing one React component inside another. When <Header /> renders, React automatically executes Title and puts its <h1> right above the <h2>.
const Header1 = ()=> (
  <div id="container">
    <Title /> {/* Nesting Title inside Header */}
    <h2 className = "sub-heading">Day1 Fundamenatls</h2>
  </div>
)
// Render using your existing root variable (e.g., root3 or rooot)
// Wrap <Header /> and <Start /> in a Fragment (<>...</>),To render two sibling components side-by-side inside root3.render(), wrap them in a React Fragment (<> and </>):
root3.render(
  <>
  <Header1 />
  <Start />
  <Button />
  </>
);
//React day 2
//JSX
const number = 1000;
const Component = () =>(
  <div>
    <h2>the number is : {number}</h2>
    <h3>Calculation : {10 + 20 }</h3>
    <p>Dynamic : {number * 2}</p>
  </div>
);
root3.render(<Component />)

//React day 3
//Functional Componets and Composition

 //Small atomic components
 const UserAvatar = () => {
   return <img src = "https://i.pinimg.com/1200x/8e/74/ae/8e74ae522d13fac3672574ff04a22324.jpg" alt= "User" />;
 }//component name always starts with a capital latter

 //Composing it inside a larger component
 const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>techblog</h1>
      <UserAvatar/> {/* Component Composition */}
    </nav>
  )
 }
 const web = ReactDOM.createRoot(document.getElementById("web"))
 web.render(
 <Navbar/>
 );

 //Props

 //Parent passes data via attributes
 //part A
 const Header= () =>{
  return <div>I am header</div>
 };
 const Body = () =>{
  return <div>I am body</div>
 }
 const Footer = ()=>{
  return <div>i am footer</div>
 }
 const Applayout = () =>{
  return (<div>
    <Header />
    <Body />
    <Footer />
  </div>
  )
 }
 web.render(<Applayout/>)
//part B

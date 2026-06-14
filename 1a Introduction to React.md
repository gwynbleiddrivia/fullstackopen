Just did 
`npm create vite@latest`
Project name 
part1
Select Framework
React
Select a variant
Javascript
Install with npm and start now
no
Done. Now run
cd part1
npm install
npm run dev


If I selected yes in the Install with npm and start now question, every dependencies would be installed. But I would do all of that manually with pain for the sake of learning.


After `npm run dev`, the application will start in localhost:5173, if the port is not free, vite starts the app on the nect port number.

If I do `code .` in the directory part1 here, the visual studio code will show that the code for the application resides in the src folder.

Lets completely delete the App.css, index.css and the assets directory from src. They are not needed rn.

In `main.jsx`,

```jsx
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
```

In `App.jsx`,

```jsx
const App = () => {
  return (
    <div>
      <p>
        Hello World
      </p>
    </div>
  )
}
export default App
```

The App.jsx defines a component named App which returns a div wrapping a p tag saying Hello World, the function is assigned to a const variable App. The App is defined like an arrow function, a core feature in EC6.

The main.jsx last line `ReactDOM.createRoot(document.getElementById('root')).render(<App/>)`
This line renders the contents of `<App/>` into the div element of the body in index.html, that div element has the id of `root`
Look closely at the body element in the index.html. It does not contain any html markup visible to us.

In `index.html`

```html
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
```


Lets refocus on `App.jsx`
The return function can contain any kind of javascript code

```jsx
const App = () => {
  return (
  console.log("Hello from component"),
    <div>
      <p>
        Hello World
      </p>
    </div>
  )
}
export default App
```

`Ctrl+Shift+I` will by default open the browser console. We can see the Hello from component there.
Interestingly, I had to give a comma after the console.log statement, as if the return statement is like this
`return(something,something else, something more)`

`return(console.log("dsdf"),<div></div>)`

Like, I can write a JS console log, after a comma, I can write a HTML markup too. 

This is pretty important. I faced plethora of error for not knowing this clearly.

The first rule of Web Development. 

`~~~ALWAYS KEEP THE BROWSER CONSOLE OPEN~~~`

I should actually write JS code in the App variable outside the return statement

```jsx
const App = () => {
  const now = new Date()
  const a = 10
  const b = 20	
  console.log("Hello from component")
  return (
    <div>
      <p>
        Hello World
      </p>
      <p>The date is {now.toString()}</p>
      <p>{a} plus {b} is {a+b}</p>
    </div>
  )
}
export default App
```

To reference variables outside the return function, inside the App variable a `{}` is used. 
This is also important. I also faced errors and bugs for this.

JSX returned by React components is compiled into Javascript by Babel
Babel is a toolchain to convert EC 2015+ code into compatible Javascript older version.

JSX is XML like. Which supposedly means that the tags has to be closed. Like in html, we write a newline empty element as `<br>`, but in JSX it has to be written as  `<br/>`

The last line `export default App` is very important. If we remove it, the JSX does not get exported to main.jsx

We can include another component beside App there, like

```jsx
const App = () => {
  const now = new Date()
  const a = 10
  const b = 20  
  console.log("Hello from component")
  return (
    <div>
      <Hello/>
      <p>
        Hello World, it is {now.toString()}
      </p>
      <p>{a} + {b} = {a + b}</p>
    </div>
  )
}

const Hello = () => {
  return (
    <div>
      <p>
        Hello World, it is {new Date().toString()}
      </p>
    </div>
  )
}

export default App
```

Interesting this is the Hello component can totally read the now variable in the App component.

It is a strong convention to keep the root component like App here to keep at the top of the component tree of the Application.


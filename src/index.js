// import React from 'react'; //creation logic
// import ReactDOM from 'react-dom/client'; //render logic 
// import App from './App'; //app is a component we have imported

// ReactDOM.render(
//   <App />, //ek component 
//   document.getElementById('root') //aur ek jagah jha us component ko dikhata hai
// );

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import MyComp from './MyComp';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <div>
      <App />
    </div>
);

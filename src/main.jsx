import {createRoot} from 'react-dom/client';
import App from './app/App.jsx';

const root=createRoot(document.getElementById('app'));
// call render() after changing saved data
window.render=()=>{normalize();theme();root.render(<App/>)};

// remember which collapsible sections are open
document.addEventListener('click',e=>{
  if(!e.target.closest('summary'))return;
  const d=e.target.closest('details');
  d.dataset.fold?folds[d.dataset.fold]=!d.open:filterOpen=!d.open;
});

render();

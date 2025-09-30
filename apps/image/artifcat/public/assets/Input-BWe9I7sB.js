import{r as e,j as i,d}from"./index-xqPtxtO-.js";import{u as f}from"./useClickOutside-avaVoXtp.js";const p=d.div`
  padding: 4px 2px;

  .selection {
    cursor: pointer;
    min-width: 100px;
    min-height: 14px;
  }

`,g=({value:r,onChange:c,onPersist:o})=>{const u=e.useRef(null),t=e.useRef(null),[s,n]=e.useState(!1),a=e.useCallback(()=>n(!1),[]);return f(u,a),e.useEffect(()=>{s&&t.current&&t.current.focus()},[t.current,s]),i.jsxs(p,{ref:u,children:[!s&&i.jsx("div",{className:"selection",onClick:()=>n(!0),children:r}),s&&i.jsx("input",{ref:t,type:"text",value:r,onChange:l=>c(l.target.value),onBlur:()=>{n(!1),o()}})]})};export{g as Input,g as default};

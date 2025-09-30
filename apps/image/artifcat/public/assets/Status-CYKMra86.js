import{r,j as n,d as u}from"./index-xqPtxtO-.js";import{u as E}from"./useClickOutside-avaVoXtp.js";var o=(e=>(e[e.SUBMITTED=0]="SUBMITTED",e[e.PENDING=1]="PENDING",e[e.DONE=2]="DONE",e[e.CANCELLED=3]="CANCELLED",e))(o||{});const x=u.div`
  position: relative;
  padding: 4px 2px;
  border-radius: 4px;

  .selection {
    cursor: pointer;
  }

  .options {
    background-color: #fff;
    position: absolute;
    z-index: 10;
    list-style: none;

    box-shadow: 1px 1px 3px 1px;
    padding: 4px;
    margin: 0px;

    li {
      padding: 0px 4px;
      cursor: pointer;
    }
    li:hover {
      background-color: #DDE;
    }
  }
`,i=e=>e===o.PENDING?"pending":e===o.DONE?"done":e===o.CANCELLED?"cancelled":"submitted",C=({status:e,onChangeStatus:c})=>{const l=r.useRef(null),[a,t]=r.useState(!1),p=r.useCallback(()=>t(!1),[]);E(l,p);const s=d=>()=>{t(!1),c(d)};return n.jsxs(x,{ref:l,children:[n.jsx("div",{className:"selection",onClick:()=>t(!0),children:i(e)}),a&&n.jsxs("ul",{className:"options",children:[n.jsx("li",{role:"option",onClick:s(o.SUBMITTED),children:i(o.SUBMITTED)}),n.jsx("li",{role:"option",onClick:s(o.PENDING),children:i(o.PENDING)}),n.jsx("li",{role:"option",onClick:s(o.DONE),children:i(o.DONE)}),n.jsx("li",{role:"option",onClick:s(o.CANCELLED),children:i(o.CANCELLED)})]})]})};export{C as Status,C as default};

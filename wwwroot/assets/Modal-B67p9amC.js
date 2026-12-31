import{ab as Ze,D as U,ac as Qe,ad as G,m as d,o as h,ae as eo,H as $,J as m,af as oo,ag as co,p as Z,c as x,r as j,ah as K,n as z,ai as to,aj as no,q as Pe,ak as uo,y as ro,N as Re,z as ee,O as ie,al as io,L as fo,am as q,G as go,B as Me,F as Ae,an as vo,ao as ho,ap as mo,aq as bo,ar as _e,as as po,at as Co,au as yo,av as ko,aw as xo,ax as Ce,ay as ye,az as ao,aA as wo,aB as So,aC as zo,aD as Po,aE as Ro,aF as Bo,aG as $o,aH as Fo,aI as Eo,aJ as Oo,aK as To}from"./index-dt7ppnjt.js";import{Y as se,Z as Be,L as ce,r as O,K as Mo,w as ae,a as de,o as l,q as P,i as Ao,b as A,C as N,g as ke,c as I,E as J,F as Le,_ as _o,v as xe,$ as Lo,z as we,A as Ie,a0 as lo,T as Se,S as te,U as le,n as De}from"./vue-core-7ighprUw.js";import{e as Io}from"./useQuery-CQuHOny4.js";import{k as $e}from"./keysOf-HiGXOwLp.js";const oe=O(null);function He(e){if(e.clientX>0||e.clientY>0)oe.value={x:e.clientX,y:e.clientY};else{const{target:n}=e;if(n instanceof Element){const{left:r,top:o,width:s,height:b}=n.getBoundingClientRect();r>0||o>0?oe.value={x:r+s/2,y:o+b/2}:oe.value={x:0,y:0}}else oe.value=null}}let ne=0,Ne=!0;function Do(){if(!Ze)return se(O(null));ne===0&&U("click",document,He,!0);const e=()=>{ne+=1};return Ne&&(Ne=Qe())?(Be(e),ce(()=>{ne-=1,ne===0&&G("click",document,He,!0)})):e(),se(oe)}const Ho=O(void 0);let re=0;function je(){Ho.value=Date.now()}let Ye=!0;function No(e){if(!Ze)return se(O(!1));const n=O(!1);let r=null;function o(){r!==null&&window.clearTimeout(r)}function s(){o(),n.value=!0,r=window.setTimeout(()=>{n.value=!1},e)}re===0&&U("click",window,je,!0);const b=()=>{re+=1,U("click",window,s,!0)};return Ye&&(Ye=Qe())?(Be(b),ce(()=>{re-=1,re===0&&G("click",window,je,!0),G("click",window,s,!0),o()})):b(),se(n)}let W=0,Xe="",Ve="",Ke="",qe="";const We=O("0px");function jo(e){if(typeof document>"u")return;const n=document.documentElement;let r,o=!1;const s=()=>{n.style.marginRight=Xe,n.style.overflow=Ve,n.style.overflowX=Ke,n.style.overflowY=qe,We.value="0px"};Mo(()=>{r=ae(e,b=>{if(b){if(!W){const f=window.innerWidth-n.offsetWidth;f>0&&(Xe=n.style.marginRight,n.style.marginRight=`${f}px`,We.value=`${f}px`),Ve=n.style.overflow,Ke=n.style.overflowX,qe=n.style.overflowY,n.style.overflow="hidden",n.style.overflowX="hidden",n.style.overflowY="hidden"}o=!0,W++}else W--,W||s(),o=!1},{immediate:!0})}),ce(()=>{r?.(),o&&(W--,W||s(),o=!1)})}const Ue=h("card-content",`
 flex: 1;
 min-width: 0;
 box-sizing: border-box;
 padding: 0 var(--n-padding-left) var(--n-padding-bottom) var(--n-padding-left);
 font-size: var(--n-font-size);
`);var Yo=d([h("card",`
 font-size: var(--n-font-size);
 line-height: var(--n-line-height);
 display: flex;
 flex-direction: column;
 width: 100%;
 box-sizing: border-box;
 position: relative;
 border-radius: var(--n-border-radius);
 background-color: var(--n-color);
 color: var(--n-text-color);
 word-break: break-word;
 transition: 
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[eo({background:"var(--n-color-modal)"}),$("hoverable",[d("&:hover","box-shadow: var(--n-box-shadow);")]),$("content-segmented",[d(">",[h("card-content",`
 padding-top: var(--n-padding-bottom);
 `),m("content-scrollbar",[d(">",[h("scrollbar-container",[d(">",[h("card-content",`
 padding-top: var(--n-padding-bottom);
 `)])])])])])]),$("content-soft-segmented",[d(">",[h("card-content",`
 margin: 0 var(--n-padding-left);
 padding: var(--n-padding-bottom) 0;
 `),m("content-scrollbar",[d(">",[h("scrollbar-container",[d(">",[h("card-content",`
 margin: 0 var(--n-padding-left);
 padding: var(--n-padding-bottom) 0;
 `)])])])])])]),$("footer-segmented",[d(">",[m("footer",`
 padding-top: var(--n-padding-bottom);
 `)])]),$("footer-soft-segmented",[d(">",[m("footer",`
 padding: var(--n-padding-bottom) 0;
 margin: 0 var(--n-padding-left);
 `)])]),d(">",[h("card-header",`
 box-sizing: border-box;
 display: flex;
 align-items: center;
 font-size: var(--n-title-font-size);
 padding:
 var(--n-padding-top)
 var(--n-padding-left)
 var(--n-padding-bottom)
 var(--n-padding-left);
 `,[m("main",`
 font-weight: var(--n-title-font-weight);
 transition: color .3s var(--n-bezier);
 flex: 1;
 min-width: 0;
 color: var(--n-title-text-color);
 `),m("extra",`
 display: flex;
 align-items: center;
 font-size: var(--n-font-size);
 font-weight: 400;
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),m("close",`
 margin: 0 0 0 8px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]),m("action",`
 box-sizing: border-box;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 background-clip: padding-box;
 background-color: var(--n-action-color);
 `),Ue,h("card-content",[d("&:first-child",`
 padding-top: var(--n-padding-bottom);
 `)]),m("content-scrollbar",`
 display: flex;
 flex-direction: column;
 `,[d(">",[h("scrollbar-container",[d(">",[Ue])])]),d("&:first-child >",[h("scrollbar-container",[d(">",[h("card-content",`
 padding-top: var(--n-padding-bottom);
 `)])])])]),m("footer",`
 box-sizing: border-box;
 padding: 0 var(--n-padding-left) var(--n-padding-bottom) var(--n-padding-left);
 font-size: var(--n-font-size);
 `,[d("&:first-child",`
 padding-top: var(--n-padding-bottom);
 `)]),m("action",`
 background-color: var(--n-action-color);
 padding: var(--n-padding-bottom) var(--n-padding-left);
 border-bottom-left-radius: var(--n-border-radius);
 border-bottom-right-radius: var(--n-border-radius);
 `)]),h("card-cover",`
 overflow: hidden;
 width: 100%;
 border-radius: var(--n-border-radius) var(--n-border-radius) 0 0;
 `,[d("img",`
 display: block;
 width: 100%;
 `)]),$("bordered",`
 border: 1px solid var(--n-border-color);
 `,[d("&:target","border-color: var(--n-color-target);")]),$("action-segmented",[d(">",[m("action",[d("&:not(:first-child)",`
 border-top: 1px solid var(--n-border-color);
 `)])])]),$("content-segmented, content-soft-segmented",[d(">",[h("card-content",`
 transition: border-color 0.3s var(--n-bezier);
 `,[d("&:not(:first-child)",`
 border-top: 1px solid var(--n-border-color);
 `)]),m("content-scrollbar",`
 transition: border-color 0.3s var(--n-bezier);
 `,[d("&:not(:first-child)",`
 border-top: 1px solid var(--n-border-color);
 `)])])]),$("footer-segmented, footer-soft-segmented",[d(">",[m("footer",`
 transition: border-color 0.3s var(--n-bezier);
 `,[d("&:not(:first-child)",`
 border-top: 1px solid var(--n-border-color);
 `)])])]),$("embedded",`
 background-color: var(--n-color-embedded);
 `)]),oo(h("card",`
 background: var(--n-color-modal);
 `,[$("embedded",`
 background-color: var(--n-color-embedded-modal);
 `)])),co(h("card",`
 background: var(--n-color-popover);
 `,[$("embedded",`
 background-color: var(--n-color-embedded-popover);
 `)]))]);const Fe={title:[String,Function],contentClass:String,contentStyle:[Object,String],contentScrollable:Boolean,headerClass:String,headerStyle:[Object,String],headerExtraClass:String,headerExtraStyle:[Object,String],footerClass:String,footerStyle:[Object,String],embedded:Boolean,segmented:{type:[Boolean,Object],default:!1},size:String,bordered:{type:Boolean,default:!0},closable:Boolean,hoverable:Boolean,role:String,onClose:[Function,Array],tag:{type:String,default:"div"},cover:Function,content:[String,Function],footer:Function,action:Function,headerExtra:Function,closeFocusable:Boolean},Xo=$e(Fe),Vo={...Z.props,...Fe};var Ko=de({name:"Card",props:Vo,slots:Object,setup(e){const n=()=>{const{onClose:a}=e;a&&ee(a)},{inlineThemeDisabled:r,mergedClsPrefixRef:o,mergedRtlRef:s,mergedComponentPropsRef:b}=Pe(e),f=Z("Card","-card",Yo,uo,e,o),y=ro("Card",s,o),w=I(()=>e.size||b?.value?.Card?.size||"medium"),p=I(()=>{const a=w.value,{self:{color:v,colorModal:k,colorTarget:S,textColor:_,titleTextColor:T,titleFontWeight:g,borderColor:M,actionColor:R,borderRadius:C,lineHeight:L,closeIconColor:i,closeIconColorHover:u,closeIconColorPressed:E,closeColorHover:F,closeColorPressed:c,closeBorderRadius:B,closeIconSize:D,closeSize:H,boxShadow:Y,colorPopover:X,colorEmbedded:ue,colorEmbeddedModal:fe,colorEmbeddedPopover:ge,[ie("padding",a)]:ve,[ie("fontSize",a)]:he,[ie("titleFontSize",a)]:me},common:{cubicBezierEaseInOut:be}}=f.value,{top:pe,left:V,bottom:so}=io(ve);return{"--n-bezier":be,"--n-border-radius":C,"--n-color":v,"--n-color-modal":k,"--n-color-popover":X,"--n-color-embedded":ue,"--n-color-embedded-modal":fe,"--n-color-embedded-popover":ge,"--n-color-target":S,"--n-text-color":_,"--n-line-height":L,"--n-action-color":R,"--n-title-text-color":T,"--n-title-font-weight":g,"--n-close-icon-color":i,"--n-close-icon-color-hover":u,"--n-close-icon-color-pressed":E,"--n-close-color-hover":F,"--n-close-color-pressed":c,"--n-border-color":M,"--n-box-shadow":Y,"--n-padding-top":pe,"--n-padding-bottom":so,"--n-padding-left":V,"--n-font-size":he,"--n-title-font-size":me,"--n-close-size":H,"--n-close-icon-size":D,"--n-close-border-radius":B}}),t=r?Re("card",I(()=>w.value[0]),p,e):void 0;return{rtlEnabled:y,mergedClsPrefix:o,mergedTheme:f,handleCloseClick:n,cssVars:r?void 0:p,themeClass:t?.themeClass,onRender:t?.onRender}},render(){const{segmented:e,bordered:n,hoverable:r,mergedClsPrefix:o,rtlEnabled:s,onRender:b,embedded:f,tag:y,$slots:w}=this;return b?.(),l(),P(y,{class:z([`${o}-card`,this.themeClass,f&&`${o}-card--embedded`,{[`${o}-card--rtl`]:s,[`${o}-card--content-scrollable`]:this.contentScrollable,[`${o}-card--content${typeof e!="boolean"&&e.content==="soft"?"-soft":""}-segmented`]:e===!0||e!==!1&&e.content,[`${o}-card--footer${typeof e!="boolean"&&e.footer==="soft"?"-soft":""}-segmented`]:e===!0||e!==!1&&e.footer,[`${o}-card--action-segmented`]:e===!0||e!==!1&&e.action,[`${o}-card--bordered`]:n,[`${o}-card--hoverable`]:r}]),style:N(this.cssVars),role:this.role},{default:Ao(()=>[x(()=>j(w.cover,p=>{const t=this.cover?K([this.cover()]):p;return t&&(l(),A("div",{class:z(`${o}-card-cover`),role:"none"},[x(()=>t)],2))})),x(()=>j(w.header,p=>{const{title:t}=this,a=t?K(typeof t=="function"?[t()]:[t]):p;return a||this.closable?(l(),A("div",{key:1,class:z([`${o}-card-header`,this.headerClass]),style:N(this.headerStyle),role:"heading"},[ke("div",{class:z(`${o}-card-header__main`),role:"heading"},[x(()=>a)],2),x(()=>j(w["header-extra"],v=>{const k=this.headerExtra?K([this.headerExtra()]):v;return k&&(l(),A("div",{class:z([`${o}-card-header__extra`,this.headerExtraClass]),style:N(this.headerExtraStyle)},[x(()=>k)],6))})),x(()=>this.closable&&(l(),P(to,{clsPrefix:o,class:z(`${o}-card-header__close`),onClick:this.handleCloseClick,focusable:this.closeFocusable,absolute:!0},null,8,["clsPrefix","class","onClick","focusable"])))],6)):null})),x(()=>j(w.default,p=>{const{content:t}=this,a=t?K(typeof t=="function"?[t()]:[t]):p;return a?this.contentScrollable?(l(),P(no,{key:2,class:z(`${o}-card__content-scrollbar`),contentClass:[`${o}-card-content`,this.contentClass],contentStyle:this.contentStyle},{default:()=>a},1032,["class","contentClass","contentStyle"])):(l(),A("div",{key:3,class:z([`${o}-card-content`,this.contentClass]),style:N(this.contentStyle),role:"none"},[x(()=>a)],6)):null})),x(()=>j(w.footer,p=>{const t=this.footer?K([this.footer()]):p;return t&&(l(),A("div",{class:z([`${o}-card__footer`,this.footerClass]),style:N(this.footerStyle),role:"none"},[x(()=>t)],6))})),x(()=>j(w.action,p=>{const t=this.action?K([this.action()]):p;return t&&(l(),A("div",{class:z(`${o}-card__action`),role:"none"},[x(()=>t)],2))}))]),_:2},1032,["class","style","role"])}});const qo=fo("n-dialog-provider"),Ee={icon:Function,type:{type:String,default:"default"},title:[String,Function],closable:{type:Boolean,default:!0},negativeText:String,positiveText:String,positiveButtonProps:Object,negativeButtonProps:Object,content:[String,Function],action:Function,showIcon:{type:Boolean,default:!0},loading:Boolean,bordered:Boolean,iconPlacement:String,titleClass:[String,Array],titleStyle:[String,Object],contentClass:[String,Array],contentStyle:[String,Object],actionClass:[String,Array],actionStyle:[String,Object],onPositiveClick:Function,onNegativeClick:Function,onClose:Function,closeFocusable:Boolean},Wo=$e(Ee);var Uo=d([h("dialog",`
 --n-icon-margin: var(--n-icon-margin-top) var(--n-icon-margin-right) var(--n-icon-margin-bottom) var(--n-icon-margin-left);
 word-break: break-word;
 line-height: var(--n-line-height);
 position: relative;
 background: var(--n-color);
 color: var(--n-text-color);
 box-sizing: border-box;
 margin: auto;
 border-radius: var(--n-border-radius);
 padding: var(--n-padding);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `,[m("icon",`
 color: var(--n-icon-color);
 `),$("bordered",`
 border: var(--n-border);
 `),$("icon-top",[m("close",`
 margin: var(--n-close-margin);
 `),m("icon",`
 margin: var(--n-icon-margin);
 `),m("content",`
 text-align: center;
 `),m("title",`
 justify-content: center;
 `),m("action",`
 justify-content: center;
 `)]),$("icon-left",[m("icon",`
 margin: var(--n-icon-margin);
 `),$("closable",[m("title",`
 padding-right: calc(var(--n-close-size) + 6px);
 `)])]),m("close",`
 position: absolute;
 right: 0;
 top: 0;
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 z-index: 1;
 `),m("content",`
 font-size: var(--n-font-size);
 margin: var(--n-content-margin);
 position: relative;
 word-break: break-word;
 `,[$("last","margin-bottom: 0;")]),m("action",`
 display: flex;
 justify-content: flex-end;
 `,[d("> *:not(:last-child)",`
 margin-right: var(--n-action-space);
 `)]),m("icon",`
 font-size: var(--n-icon-size);
 transition: color .3s var(--n-bezier);
 `),m("title",`
 transition: color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 font-size: var(--n-title-font-size);
 font-weight: var(--n-title-font-weight);
 color: var(--n-title-text-color);
 `),h("dialog-icon-container",`
 display: flex;
 justify-content: center;
 `)]),oo(h("dialog",`
 width: 446px;
 max-width: calc(100vw - 32px);
 `)),h("dialog",[eo(`
 width: 446px;
 max-width: calc(100vw - 32px);
 `)])]);const Go={default:()=>(l(),P(_e)),info:()=>(l(),P(_e)),success:()=>(l(),P(bo)),warning:()=>(l(),P(mo)),error:()=>(l(),P(ho))},Jo=de({name:"Dialog",alias:["NimbusConfirmCard","Confirm"],props:{...Z.props,...Ee},slots:Object,setup(e){const{mergedComponentPropsRef:n,mergedClsPrefixRef:r,inlineThemeDisabled:o,mergedRtlRef:s}=Pe(e),b=ro("Dialog",s,r),f=I(()=>{const{iconPlacement:k}=e;return k||n?.value?.Dialog?.iconPlacement||"left"});function y(k){const{onPositiveClick:S}=e;S&&S(k)}function w(k){const{onNegativeClick:S}=e;S&&S(k)}function p(){const{onClose:k}=e;k&&k()}const t=Z("Dialog","-dialog",Uo,vo,e,r),a=I(()=>{const{type:k}=e,S=f.value,{common:{cubicBezierEaseInOut:_},self:{fontSize:T,lineHeight:g,border:M,titleTextColor:R,textColor:C,color:L,closeBorderRadius:i,closeColorHover:u,closeColorPressed:E,closeIconColor:F,closeIconColorHover:c,closeIconColorPressed:B,closeIconSize:D,borderRadius:H,titleFontWeight:Y,titleFontSize:X,padding:ue,iconSize:fe,actionSpace:ge,contentMargin:ve,closeSize:he,[S==="top"?"iconMarginIconTop":"iconMargin"]:me,[S==="top"?"closeMarginIconTop":"closeMargin"]:be,[ie("iconColor",k)]:pe}}=t.value,V=io(me);return{"--n-font-size":T,"--n-icon-color":pe,"--n-bezier":_,"--n-close-margin":be,"--n-icon-margin-top":V.top,"--n-icon-margin-right":V.right,"--n-icon-margin-bottom":V.bottom,"--n-icon-margin-left":V.left,"--n-icon-size":fe,"--n-close-size":he,"--n-close-icon-size":D,"--n-close-border-radius":i,"--n-close-color-hover":u,"--n-close-color-pressed":E,"--n-close-icon-color":F,"--n-close-icon-color-hover":c,"--n-close-icon-color-pressed":B,"--n-color":L,"--n-text-color":C,"--n-border-radius":H,"--n-padding":ue,"--n-line-height":g,"--n-border":M,"--n-content-margin":ve,"--n-title-font-size":X,"--n-title-font-weight":Y,"--n-title-text-color":R,"--n-action-space":ge}}),v=o?Re("dialog",I(()=>`${e.type[0]}${f.value[0]}`),a,e):void 0;return{mergedClsPrefix:r,rtlEnabled:b,mergedIconPlacement:f,mergedTheme:t,handlePositiveClick:y,handleNegativeClick:w,handleCloseClick:p,cssVars:o?void 0:a,themeClass:v?.themeClass,onRender:v?.onRender}},render(){const{bordered:e,mergedIconPlacement:n,cssVars:r,closable:o,showIcon:s,title:b,content:f,action:y,negativeText:w,positiveText:p,positiveButtonProps:t,negativeButtonProps:a,handlePositiveClick:v,handleNegativeClick:k,mergedTheme:S,loading:_,type:T,mergedClsPrefix:g}=this;this.onRender?.();const M=s?(l(),P(go,{key:1,clsPrefix:g,class:z(`${g}-dialog__icon`)},{default:()=>j(this.$slots.icon,C=>C||(this.icon?q(this.icon):Go[this.type]()))},1032,["clsPrefix","class"])):null,R=j(this.$slots.action,C=>C||p||w||y?(l(),A("div",{key:2,class:z([`${g}-dialog__action`,this.actionClass]),style:N(this.actionStyle)},[x(()=>C||(y?[q(y)]:[this.negativeText&&(l(),P(Me,J({key:3,theme:S.peers.Button,themeOverrides:S.peerOverrides.Button,ghost:!0,size:"small",onClick:k},a),{default:()=>q(this.negativeText)},1040,["theme","themeOverrides","onClick"])),this.positiveText&&(l(),P(Me,J({key:4,theme:S.peers.Button,themeOverrides:S.peerOverrides.Button,size:"small",type:T==="default"?"primary":T,disabled:_,loading:_,onClick:v},t),{default:()=>q(this.positiveText)},1040,["theme","themeOverrides","type","disabled","loading","onClick"]))]))],6)):null);return l(),A("div",{class:z([`${g}-dialog`,this.themeClass,this.closable&&`${g}-dialog--closable`,`${g}-dialog--icon-${n}`,e&&`${g}-dialog--bordered`,this.rtlEnabled&&`${g}-dialog--rtl`]),style:N(r),role:"dialog"},[o?(l(),A(Le,{key:0},[x(()=>j(this.$slots.close,C=>{const L=[`${g}-dialog__close`,this.rtlEnabled&&`${g}-dialog--rtl`];return C?(l(),A("div",{key:5,class:z(L)},[x(()=>C)],2)):(l(),P(to,{key:6,focusable:this.closeFocusable,clsPrefix:g,class:z(L),onClick:this.handleCloseClick},null,8,["focusable","clsPrefix","class","onClick"]))}))],64)):x(()=>null),s&&n==="top"?(l(),A("div",{key:2,class:z(`${g}-dialog-icon-container`)},[x(()=>M)],2)):x(()=>null),ke("div",{class:z([`${g}-dialog__title`,this.titleClass]),style:N(this.titleStyle)},[s&&n==="left"?(l(),A(Le,{key:0},[x(()=>M)],64)):x(()=>null),x(()=>Ae(this.$slots.header,()=>[q(b)]))],6),ke("div",{class:z([`${g}-dialog__content`,R?"":`${g}-dialog__content--last`,this.contentClass]),style:N(this.contentStyle)},[x(()=>Ae(this.$slots.default,()=>[q(f)]))],6),x(()=>R)],6)}}),ze="n-draggable";function Zo(e,n){let r;const o=O(null),s=O(null),b=I(()=>e.value!==!1),f=I(()=>b.value?ze:""),y=I(()=>{const t=e.value;return t===!0||t===!1?!0:t?t.bounds!=="none":!0});function w(t){const a=t.querySelector(`.${ze}`);if(!a||!f.value)return;let v=0,k=0,S=0,_=0,T=0,g=0,M,R=null,C=null;function L(F){F.preventDefault(),M=F;const{x:c,y:B,right:D,bottom:H}=t.getBoundingClientRect();if(k=c,_=B,v=window.innerWidth-D,S=window.innerHeight-H,o.value!==null&&s.value!==null)g=o.value,T=s.value;else{const{left:Y,top:X}=t.style;T=+X.slice(0,-2),g=+Y.slice(0,-2)}}function i(){C&&(o.value=C.x,s.value=C.y,C=null),R=null}function u(F){if(!M)return;const{clientX:c,clientY:B}=M;let D=F.clientX-c,H=F.clientY-B;y.value&&(D>v?D=v:-D>k&&(D=-k),H>S?H=S:-H>_&&(H=-_)),C={x:D+g,y:H+T},R||(R=requestAnimationFrame(i))}function E(){M=void 0,R&&(cancelAnimationFrame(R),R=null),C&&(o.value=C.x,s.value=C.y,C=null),xe(()=>{n.onEnd(t)})}U("mousedown",a,L),U("mousemove",window,u),U("mouseup",window,E),r=()=>{R&&cancelAnimationFrame(R),G("mousedown",a,L),G("mousemove",window,u),G("mouseup",window,E)}}function p(){r&&(r(),r=void 0),o.value=null,s.value=null}return _o(p),{stopDrag:p,startDrag:w,draggableRef:b,draggableClassRef:f,dragX:o,dragY:s}}const Oe=O(!1);function Ge(){Oe.value=!0}function Je(){Oe.value=!1}let Q=0;function Qo(){return po&&(Be(()=>{Q||(window.addEventListener("compositionstart",Ge),window.addEventListener("compositionend",Je)),Q++}),ce(()=>{Q<=1?(window.removeEventListener("compositionstart",Ge),window.removeEventListener("compositionend",Je),Q=0):Q--})),Oe}const Te={...Fe,...Ee},et=$e(Te),ot=et.filter(e=>e!=="onClose"&&e!=="onPositiveClick"&&e!=="onNegativeClick");var tt=de({name:"ModalBody",inheritAttrs:!1,slots:Object,props:{show:{type:Boolean,required:!0},preset:String,displayDirective:{type:String,required:!0},trapFocus:{type:Boolean,default:!0},autoFocus:{type:Boolean,default:!0},blockScroll:Boolean,draggable:{type:[Boolean,Object],default:!1},maskHidden:Boolean,...Te,onClickoutside:{type:Function,required:!0},onBeforeLeave:{type:Function,required:!0},onAfterLeave:{type:Function,required:!0},onPositiveClick:{type:Function,required:!0},onNegativeClick:{type:Function,required:!0},onClose:{type:Function,required:!0},onAfterEnter:Function,onEsc:Function},setup(e){const n=O(null),r=O(null),o=O(e.show),s=O(null),b=O(null),f=Se(ao);let y=null;ae(te(e,"show"),c=>{c&&(y=f.getMousePosition())},{immediate:!0});const{stopDrag:w,startDrag:p,draggableRef:t,draggableClassRef:a,dragX:v,dragY:k}=Zo(te(e,"draggable"),{onEnd:c=>{g(c)}}),S=I(()=>De([e.titleClass,a.value])),_=I(()=>De([e.headerClass,a.value]));ae(te(e,"show"),c=>{c&&(o.value=!0)}),jo(I(()=>e.blockScroll&&o.value));function T(){if(f.transformOriginRef.value==="center")return"";const{value:c}=s,{value:B}=b;return c===null||B===null?"":r.value?`${c}px ${B+r.value.containerScrollTop}px`:""}function g(c){if(f.transformOriginRef.value==="center"||!y||!r.value)return;const B=r.value.containerScrollTop,{offsetLeft:D,offsetTop:H}=c,Y=y.y,X=y.x;s.value=-(D-X),b.value=-(H-Y-B),c.style.transformOrigin=T()}function M(c){xe(()=>{g(c)})}function R(c){c.style.transformOrigin=T(),e.onBeforeLeave()}function C(c){const B=c;t.value&&p(B),e.onAfterEnter&&e.onAfterEnter(B)}function L(){o.value=!1,s.value=null,b.value=null,w(),e.onAfterLeave()}function i(){const{onClose:c}=e;c&&c()}function u(){e.onNegativeClick()}function E(){e.onPositiveClick()}const F=O(null);return ae(F,c=>{c&&xe(()=>{const B=c.el;B&&n.value!==B&&(n.value=B)})}),le(wo,n),le(So,null),le(zo,null),{mergedTheme:f.mergedThemeRef,appear:f.appearRef,isMounted:f.isMountedRef,mergedClsPrefix:f.mergedClsPrefixRef,bodyRef:n,scrollbarRef:r,draggableClass:a,displayed:o,childNodeRef:F,cardHeaderClass:_,dialogTitleClass:S,handlePositiveClick:E,handleNegativeClick:u,handleCloseClick:i,handleAfterEnter:C,handleAfterLeave:L,handleBeforeLeave:R,handleEnter:M,dragX:v,dragY:k}},render(){const{$slots:e,$attrs:n,handleEnter:r,handleAfterEnter:o,handleAfterLeave:s,handleBeforeLeave:b,preset:f,mergedClsPrefix:y,dragX:w,dragY:p}=this,t={...n};w!==null&&p!==null&&(t.style=N([t.style,{left:`${w}px`,top:`${p}px`}]));let a=null;if(!f){if(a=Co("default",e.default,{draggableClass:this.draggableClass}),!a){yo("modal","default slot is empty");return}a=Lo(a),a.props=J({class:`${y}-modal`},t,a.props||{})}return this.displayDirective==="show"||this.displayed||this.show?we((l(),A("div",{key:1,role:"none",class:z([`${y}-modal-body-wrapper`,this.maskHidden&&`${y}-modal-body-wrapper--mask-hidden`])},[(l(),P(no,{ref:"scrollbarRef",theme:this.mergedTheme.peers.Scrollbar,themeOverrides:this.mergedTheme.peerOverrides.Scrollbar,contentClass:`${y}-modal-scroll-content`},{default:()=>(l(),P(ko,{disabled:!this.trapFocus||this.maskHidden,active:this.show,onEsc:this.onEsc,autoFocus:this.autoFocus},{default:()=>(l(),P(lo,{name:"fade-in-scale-up-transition",appear:this.appear??this.isMounted,onEnter:r,onAfterEnter:o,onAfterLeave:s,onBeforeLeave:b},{default:()=>{const v=[[Ie,this.show]];return v.push([xo,this.onClickoutside,void 0,{capture:!0}]),we(this.preset==="confirm"||this.preset==="dialog"?(l(),P(Jo,J({key:2},t,{class:[`${y}-modal`,t.class],ref:"bodyRef",theme:this.mergedTheme.peers.Dialog,themeOverrides:this.mergedTheme.peerOverrides.Dialog},Ce(this.$props,Wo),{titleClass:this.dialogTitleClass,"aria-modal":"true"}),ye(e),1040,["class","theme","themeOverrides","titleClass"])):this.preset==="card"?(l(),P(Ko,J({key:3},t,{ref:"bodyRef",class:[`${y}-modal`,t.class],theme:this.mergedTheme.peers.Card,themeOverrides:this.mergedTheme.peerOverrides.Card},Ce(this.$props,Xo),{headerClass:this.cardHeaderClass,"aria-modal":"true",role:"dialog"}),ye(e),1040,["class","theme","themeOverrides","headerClass"])):this.childNodeRef=a,v)}},1032,["appear","onEnter","onAfterEnter","onAfterLeave","onBeforeLeave"]))},1032,["disabled","active","onEsc","autoFocus"]))},1032,["theme","themeOverrides","contentClass"]))],2)),[[Ie,this.displayDirective==="if"||this.displayed||this.show]]):null}}),nt=d([h("modal-container",`
 position: fixed;
 left: 0;
 top: 0;
 height: 0;
 width: 0;
 display: flex;
 `),h("modal-mask",`
 position: fixed;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 background-color: rgba(0, 0, 0, .4);
 `,[Po({enterDuration:".25s",leaveDuration:".25s",enterCubicBezier:"var(--n-bezier-ease-out)",leaveCubicBezier:"var(--n-bezier-ease-out)"})]),h("modal-body-wrapper",`
 position: fixed;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 overflow: visible;
 `,[h("modal-scroll-content",`
 min-height: 100%;
 display: flex;
 position: relative;
 `),$("mask-hidden","pointer-events: none;",[h("modal-scroll-content",[d("> *",`
 pointer-events: all;
 `)])])]),h("modal",`
 position: relative;
 align-self: center;
 color: var(--n-text-color);
 margin: auto;
 box-shadow: var(--n-box-shadow);
 `,[Ro({duration:".25s",enterScale:".5"}),d(`.${ze}`,`
 cursor: move;
 user-select: none;
 `)])]);const rt={...Z.props,show:Boolean,showMask:{type:Boolean,default:!0},maskClosable:{type:Boolean,default:!0},preset:String,to:[String,Object],displayDirective:{type:String,default:"if"},transformOrigin:{type:String,default:"mouse"},zIndex:Number,autoFocus:{type:Boolean,default:!0},trapFocus:{type:Boolean,default:!0},closeOnEsc:{type:Boolean,default:!0},blockScroll:{type:Boolean,default:!0},...Te,draggable:[Boolean,Object],onEsc:Function,"onUpdate:show":[Function,Array],onUpdateShow:[Function,Array],onAfterEnter:Function,onBeforeLeave:Function,onAfterLeave:Function,onClose:Function,onPositiveClick:Function,onNegativeClick:Function,onMaskClick:Function,internalDialog:Boolean,internalModal:Boolean,internalAppear:{type:Boolean,default:void 0},overlayStyle:[String,Object],onBeforeHide:Function,onAfterHide:Function,onHide:Function,unstableShowMask:{type:Boolean,default:void 0}};var ct=de({name:"Modal",inheritAttrs:!1,props:rt,slots:Object,setup(e){const n=O(null),{mergedClsPrefixRef:r,namespaceRef:o,inlineThemeDisabled:s}=Pe(e),b=Z("Modal","-modal",nt,Eo,e,r),f=No(64),y=Do(),w=$o(),p=e.internalDialog?Se(qo,null):null,t=e.internalModal?Se(Oo,null):null,a=Qo();function v(i){const{onUpdateShow:u,"onUpdate:show":E,onHide:F}=e;u&&ee(u,i),E&&ee(E,i),F&&!i&&F(i)}function k(){const{onClose:i}=e;i?Promise.resolve(i()).then(u=>{u!==!1&&v(!1)}):v(!1)}function S(){const{onPositiveClick:i}=e;i?Promise.resolve(i()).then(u=>{u!==!1&&v(!1)}):v(!1)}function _(){const{onNegativeClick:i}=e;i?Promise.resolve(i()).then(u=>{u!==!1&&v(!1)}):v(!1)}function T(){const{onBeforeLeave:i,onBeforeHide:u}=e;i&&ee(i),u&&u()}function g(){const{onAfterLeave:i,onAfterHide:u}=e;i&&ee(i),u&&u()}function M(i){const{onMaskClick:u}=e;u&&u(i),e.maskClosable&&n.value?.contains(Fo(i))&&v(!1)}function R(i){e.onEsc?.(),e.show&&e.closeOnEsc&&Io(i)&&(a.value||v(!1))}le(ao,{getMousePosition:()=>{const i=p||t;if(i){const{clickedRef:u,clickedPositionRef:E}=i;if(u.value&&E.value)return E.value}return f.value?y.value:null},mergedClsPrefixRef:r,mergedThemeRef:b,isMountedRef:w,appearRef:te(e,"internalAppear"),transformOriginRef:te(e,"transformOrigin")});const C=I(()=>{const{common:{cubicBezierEaseOut:i},self:{boxShadow:u,color:E,textColor:F}}=b.value;return{"--n-bezier-ease-out":i,"--n-box-shadow":u,"--n-color":E,"--n-text-color":F}}),L=s?Re("theme-class",void 0,C,e):void 0;return{mergedClsPrefix:r,namespace:o,isMounted:w,containerRef:n,presetProps:I(()=>Ce(e,ot)),handleEsc:R,handleAfterLeave:g,handleClickoutside:M,handleBeforeLeave:T,doUpdateShow:v,handleNegativeClick:_,handlePositiveClick:S,handleCloseClick:k,cssVars:s?void 0:C,themeClass:L?.themeClass,onRender:L?.onRender}},render(){const{mergedClsPrefix:e}=this;return l(),P(Bo,{to:this.to,show:this.show},{default:()=>{this.onRender?.();const{showMask:n}=this;return we((l(),A("div",{role:"none",ref:"containerRef",class:z([`${e}-modal-container`,this.themeClass,this.namespace]),style:N(this.cssVars)},[n?(l(),P(lo,{name:"fade-in-transition",key:"mask",appear:this.internalAppear??this.isMounted},{default:()=>this.show?(l(),A("div",{key:1,"aria-hidden":!0,class:z(`${e}-modal-mask`)},null,2)):null},1032,["appear"])):x(()=>null),(l(),P(tt,J({style:this.overlayStyle},this.$attrs,{ref:"bodyWrapper",displayDirective:this.displayDirective,show:this.show,preset:this.preset,autoFocus:this.autoFocus,trapFocus:this.trapFocus,draggable:this.draggable,blockScroll:this.blockScroll,maskHidden:!n},this.presetProps,{onEsc:this.handleEsc,onClose:this.handleCloseClick,onNegativeClick:this.handleNegativeClick,onPositiveClick:this.handlePositiveClick,onBeforeLeave:this.handleBeforeLeave,onAfterEnter:this.onAfterEnter,onAfterLeave:this.handleAfterLeave,onClickoutside:this.handleClickoutside}),ye(this.$slots),1040,["style","displayDirective","show","preset","autoFocus","trapFocus","draggable","blockScroll","maskHidden","onEsc","onClose","onNegativeClick","onPositiveClick","onBeforeLeave","onAfterEnter","onAfterLeave","onClickoutside"]))],6)),[[To,{zIndex:this.zIndex,enabled:this.show}]])}},1032,["to","show"])}});export{ct as M};

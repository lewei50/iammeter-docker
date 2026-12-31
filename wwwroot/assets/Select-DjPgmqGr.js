import{g as xt,o as W,J as A,m as fe,p as xe,n as z,c as x,G as Lt,q as Ge,a$ as wo,s as Wt,N as Xe,O as te,x as $e,b0 as Ft,b1 as Ht,b2 as Dt,a9 as yt,b3 as xo,b4 as rt,a8 as Ue,l as ko,b5 as So,a4 as J,H as le,K as Be,r as it,ai as Ro,y as kt,b6 as Tt,z as me,al as We,L as zo,b7 as gt,am as Le,b8 as St,aE as Nt,aa as Fo,aj as To,F as Po,b9 as Io,ba as qe,bb as Mo,bc as Oo,bd as Bo,P as $o,be as _o,bf as Eo,bg as wt,aL as Fe,bh as Ao,w as Pt,v as Lo,aG as Wo,aH as Ho,bi as Do,bj as No,aw as It,bk as Vo,bl as Ko,bm as jo}from"./index-dt7ppnjt.js";import{m as Uo}from"./useQuery-CQuHOny4.js";import{a as ge,g as de,o as a,b as C,F as ie,q as G,C as He,c as M,r as I,U as at,T as Rt,I as we,E as Te,K as Ye,a3 as qo,a4 as Go,S as re,v as zt,j as Xo,w as _e,L as Vt,a0 as Kt,a1 as Yo,e as Zo,z as Jo,A as Qo}from"./vue-core-7ighprUw.js";import{m as bt}from"./merge-handlers-D8PmAHQZ.js";var en=ge({name:"Empty",render(){return(()=>{const e=xt("15c1a247ae156450");return e[0]||(e[0]=de("svg",{viewBox:"0 0 28 28",fill:"none",xmlns:"http://www.w3.org/2000/svg"},[de("path",{d:"M26 7.5C26 11.0899 23.0899 14 19.5 14C15.9101 14 13 11.0899 13 7.5C13 3.91015 15.9101 1 19.5 1C23.0899 1 26 3.91015 26 7.5ZM16.8536 4.14645C16.6583 3.95118 16.3417 3.95118 16.1464 4.14645C15.9512 4.34171 15.9512 4.65829 16.1464 4.85355L18.7929 7.5L16.1464 10.1464C15.9512 10.3417 15.9512 10.6583 16.1464 10.8536C16.3417 11.0488 16.6583 11.0488 16.8536 10.8536L19.5 8.20711L22.1464 10.8536C22.3417 11.0488 22.6583 11.0488 22.8536 10.8536C23.0488 10.6583 23.0488 10.3417 22.8536 10.1464L20.2071 7.5L22.8536 4.85355C23.0488 4.65829 23.0488 4.34171 22.8536 4.14645C22.6583 3.95118 22.3417 3.95118 22.1464 4.14645L19.5 6.79289L16.8536 4.14645Z",fill:"currentColor"}),de("path",{d:"M25 22.75V12.5991C24.5572 13.0765 24.053 13.4961 23.5 13.8454V16H17.5L17.3982 16.0068C17.0322 16.0565 16.75 16.3703 16.75 16.75C16.75 18.2688 15.5188 19.5 14 19.5C12.4812 19.5 11.25 18.2688 11.25 16.75L11.2432 16.6482C11.1935 16.2822 10.8797 16 10.5 16H4.5V7.25C4.5 6.2835 5.2835 5.5 6.25 5.5H12.2696C12.4146 4.97463 12.6153 4.47237 12.865 4H6.25C4.45507 4 3 5.45507 3 7.25V22.75C3 24.5449 4.45507 26 6.25 26H21.75C23.5449 26 25 24.5449 25 22.75ZM4.5 22.75V17.5H9.81597L9.85751 17.7041C10.2905 19.5919 11.9808 21 14 21L14.215 20.9947C16.2095 20.8953 17.842 19.4209 18.184 17.5H23.5V22.75C23.5 23.7165 22.7165 24.5 21.75 24.5H6.25C5.2835 24.5 4.5 23.7165 4.5 22.75Z",fill:"currentColor"})],-1))})()}}),tn=W("empty",`
 display: flex;
 flex-direction: column;
 align-items: center;
 font-size: var(--n-font-size);
`,[A("icon",`
 width: var(--n-icon-size);
 height: var(--n-icon-size);
 font-size: var(--n-icon-size);
 line-height: var(--n-icon-size);
 color: var(--n-icon-color);
 transition:
 color .3s var(--n-bezier);
 `,[fe("+",[A("description",`
 margin-top: 8px;
 `)])]),A("description",`
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),A("extra",`
 text-align: center;
 transition: color .3s var(--n-bezier);
 margin-top: 12px;
 color: var(--n-extra-text-color);
 `)]);const on={...xe.props,description:String,showDescription:{type:Boolean,default:!0},showIcon:{type:Boolean,default:!0},size:{type:String,default:"medium"},renderIcon:Function};var nn=ge({name:"Empty",props:on,slots:Object,setup(e){const{mergedClsPrefixRef:t,inlineThemeDisabled:o,mergedComponentPropsRef:s}=Ge(e),r=xe("Empty","-empty",tn,wo,e,t),{localeRef:c}=Wt("Empty"),u=M(()=>e.description??s?.value?.Empty?.description),n=M(()=>s?.value?.Empty?.renderIcon||(()=>(a(),G(en)))),g=M(()=>{const{size:p}=e,{common:{cubicBezierEaseInOut:y},self:{[te("iconSize",p)]:O,[te("fontSize",p)]:S,textColor:w,iconColor:b,extraTextColor:F}}=r.value;return{"--n-icon-size":O,"--n-font-size":S,"--n-bezier":y,"--n-text-color":w,"--n-icon-color":b,"--n-extra-text-color":F}}),v=o?Xe("empty",M(()=>{let p="";const{size:y}=e;return p+=y[0],p}),g,e):void 0;return{mergedClsPrefix:t,mergedRenderIcon:n,localizedDescription:M(()=>u.value||c.value.description),cssVars:o?void 0:g,themeClass:v?.themeClass,onRender:v?.onRender}},render(){const{$slots:e,mergedClsPrefix:t,onRender:o}=this;return o?.(),a(),C("div",{class:z([`${t}-empty`,this.themeClass]),style:He(this.cssVars)},[this.showIcon?(a(),C("div",{key:0,class:z(`${t}-empty__icon`)},[e.icon?(a(),C(ie,{key:0},[x(()=>e.icon())],64)):(a(),G(Lt,{key:1,clsPrefix:t},{default:this.mergedRenderIcon},1032,["clsPrefix"]))],2)):x(()=>null),this.showDescription?(a(),C("div",{key:2,class:z(`${t}-empty__description`)},[e.default?(a(),C(ie,{key:0},[x(()=>e.default())],64)):(a(),C(ie,{key:1},[x(()=>this.localizedDescription)],64))],2)):x(()=>null),e.extra?(a(),C("div",{key:4,class:z(`${t}-empty__extra`)},[x(()=>e.extra())],2)):x(()=>null)],6)}});function Mt(e){return e&-e}class jt{constructor(t,o){this.l=t,this.min=o;const s=new Array(t+1);for(let r=0;r<t+1;++r)s[r]=0;this.ft=s}add(t,o){if(o===0)return;const{l:s,ft:r}=this;for(t+=1;t<=s;)r[t]+=o,t+=Mt(t)}get(t){return this.sum(t+1)-this.sum(t)}sum(t){if(t===void 0&&(t=this.l),t<=0)return 0;const{ft:o,min:s,l:r}=this;if(t>r)throw new Error("[FinweckTree.sum]: `i` is larger than length.");let c=t*s;for(;t>0;)c+=o[t],t-=Mt(t);return c}getBound(t){let o=0,s=this.l;for(;s>o;){const r=Math.floor((o+s)/2),c=this.sum(r);if(c>t){s=r;continue}else if(c<t){if(o===r)return this.sum(o+1)<=t?o+1:r;o=r}else return r}return o}}let lt;function ln(){return typeof document>"u"?!1:(lt===void 0&&("matchMedia"in window?lt=window.matchMedia("(pointer:coarse)").matches:lt=!1),lt)}let pt;function Ot(){return typeof document>"u"?1:(pt===void 0&&(pt="chrome"in window?window.devicePixelRatio:1),pt)}const Ut="VVirtualListXScroll";function rn({columnsRef:e,renderColRef:t,renderItemWithColsRef:o}){const s=I(0),r=I(0),c=M(()=>{const v=e.value;if(v.length===0)return null;const p=new jt(v.length,0);return v.forEach((y,O)=>{p.add(O,y.width)}),p}),u=$e(()=>{const v=c.value;return v!==null?Math.max(v.getBound(r.value)-1,0):0}),n=v=>{const p=c.value;return p!==null?p.sum(v):0},g=$e(()=>{const v=c.value;return v!==null?Math.min(v.getBound(r.value+s.value)+1,e.value.length-1):0});return at(Ut,{startIndexRef:u,endIndexRef:g,columnsRef:e,renderColRef:t,renderItemWithColsRef:o,getLeft:n}),{listWidthRef:s,scrollLeftRef:r}}const Bt=ge({name:"VirtualListRow",props:{index:{type:Number,required:!0},item:{type:Object,required:!0}},setup(){const{startIndexRef:e,endIndexRef:t,columnsRef:o,getLeft:s,renderColRef:r,renderItemWithColsRef:c}=Rt(Ut);return{startIndex:e,endIndex:t,columns:o,renderCol:r,renderItemWithCols:c,getLeft:s}},render(){const{startIndex:e,endIndex:t,columns:o,renderCol:s,renderItemWithCols:r,getLeft:c,item:u}=this;if(r!=null)return r({itemIndex:this.index,startColIndex:e,endColIndex:t,allColumns:o,item:u,getLeft:c});if(s!=null){const n=[];for(let g=e;g<=t;++g){const v=o[g];n.push(s({column:v,left:c(g),item:u}))}return n}return null}}),an=rt(".v-vl",{maxHeight:"inherit",height:"100%",overflow:"auto",minWidth:"1px"},[rt("&:not(.v-vl--show-scrollbar)",{scrollbarWidth:"none"},[rt("&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb",{width:0,height:0,display:"none"})])]),sn=ge({name:"VirtualList",inheritAttrs:!1,props:{showScrollbar:{type:Boolean,default:!0},columns:{type:Array,default:()=>[]},renderCol:Function,renderItemWithCols:Function,items:{type:Array,default:()=>[]},itemSize:{type:Number,required:!0},itemResizable:Boolean,itemsStyle:[String,Object],visibleItemsTag:{type:[String,Object],default:"div"},visibleItemsProps:Object,ignoreItemResize:Boolean,onScroll:Function,onWheel:Function,onResize:Function,defaultScrollKey:[Number,String],defaultScrollIndex:Number,keyField:{type:String,default:"key"},paddingTop:{type:[Number,String],default:0},paddingBottom:{type:[Number,String],default:0}},setup(e){const t=Ht();an.mount({id:"vueuc/virtual-list",head:!0,anchorMetaName:Dt,ssr:t}),Ye(()=>{const{defaultScrollIndex:h,defaultScrollKey:m}=e;h!=null?F({index:h}):m!=null&&F({key:m})});let o=!1,s=!1;qo(()=>{if(o=!1,!s){s=!0;return}F({top:S.value,left:u.value})}),Go(()=>{o=!0,s||(s=!0)});const r=$e(()=>{if(e.renderCol==null&&e.renderItemWithCols==null||e.columns.length===0)return;let h=0;return e.columns.forEach(m=>{h+=m.width}),h}),c=M(()=>{const h=new Map,{keyField:m}=e;return e.items.forEach((L,_)=>{h.set(L[m],_)}),h}),{scrollLeftRef:u,listWidthRef:n}=rn({columnsRef:re(e,"columns"),renderColRef:re(e,"renderCol"),renderItemWithColsRef:re(e,"renderItemWithCols")}),g=I(null),v=I(void 0),p=new Map,y=M(()=>{const{items:h,itemSize:m,keyField:L}=e,_=new jt(h.length,m);return h.forEach((Z,X)=>{const V=Z[L],ee=p.get(V);ee!==void 0&&_.add(X,ee)}),_}),O=I(0),S=I(0),w=$e(()=>Math.max(y.value.getBound(S.value-yt(e.paddingTop))-1,0)),b=M(()=>{const{value:h}=v;if(h===void 0)return[];const{items:m,itemSize:L}=e,_=w.value,Z=Math.min(_+Math.ceil(h/L+1),m.length-1),X=[];for(let V=_;V<=Z;++V)X.push(m[V]);return X}),F=(h,m)=>{if(typeof h=="number"){D(h,m,"auto");return}const{left:L,top:_,index:Z,key:X,position:V,behavior:ee,debounce:q=!0}=h;if(L!==void 0||_!==void 0)D(L,_,ee);else if(Z!==void 0)B(Z,ee,q);else if(X!==void 0){const ve=c.value.get(X);ve!==void 0&&B(ve,ee,q)}else V==="bottom"?D(0,Number.MAX_SAFE_INTEGER,ee):V==="top"&&D(0,0,ee)};let R,k=null;function B(h,m,L){const _=g.value;if(_==null)return;const{value:Z}=y,X=Z.sum(h)+yt(e.paddingTop);if(!L)_.scrollTo({left:0,top:X,behavior:m});else{R=h,k!==null&&window.clearTimeout(k),k=window.setTimeout(()=>{R=void 0,k=null},16);const{scrollTop:V,offsetHeight:ee}=_;if(X>V){const q=Z.get(h);X+q<=V+ee||_.scrollTo({left:0,top:X+q-ee,behavior:m})}else _.scrollTo({left:0,top:X,behavior:m})}}function D(h,m,L){const _=g.value;_?.scrollTo({left:h,top:m,behavior:L})}function N(h,m){var L,_,Z;if(o||e.ignoreItemResize||j(m.target))return;const{value:X}=y,V=c.value.get(h),ee=X.get(V),q=(Z=(_=(L=m.borderBoxSize)===null||L===void 0?void 0:L[0])===null||_===void 0?void 0:_.blockSize)!==null&&Z!==void 0?Z:m.contentRect.height;if(q===ee)return;q-e.itemSize===0?p.delete(h):p.set(h,q-e.itemSize);const ue=q-ee;if(ue===0)return;X.add(V,ue);const d=g.value;if(d!=null){if(R===void 0){const $=X.sum(V);d.scrollTop>$&&d.scrollBy(0,ue)}else if(V<R)d.scrollBy(0,ue);else if(V===R){const $=X.sum(V);q+$>d.scrollTop+d.offsetHeight&&d.scrollBy(0,ue)}ne()}O.value++}const H=!ln();let Q=!1;function oe(h){var m;(m=e.onScroll)===null||m===void 0||m.call(e,h),(!H||!Q)&&ne()}function se(h){var m;if((m=e.onWheel)===null||m===void 0||m.call(e,h),H){const L=g.value;if(L!=null){if(h.deltaX===0&&(L.scrollTop===0&&h.deltaY<=0||L.scrollTop+L.offsetHeight>=L.scrollHeight&&h.deltaY>=0))return;h.preventDefault(),L.scrollTop+=h.deltaY/Ot(),L.scrollLeft+=h.deltaX/Ot(),ne(),Q=!0,xo(()=>{Q=!1})}}}function ce(h){if(o||j(h.target))return;if(e.renderCol==null&&e.renderItemWithCols==null){if(h.contentRect.height===v.value)return}else if(h.contentRect.height===v.value&&h.contentRect.width===n.value)return;v.value=h.contentRect.height,n.value=h.contentRect.width;const{onResize:m}=e;m!==void 0&&m(h)}function ne(){const{value:h}=g;h!=null&&(S.value=h.scrollTop,u.value=h.scrollLeft)}function j(h){let m=h;for(;m!==null;){if(m.style.display==="none")return!0;m=m.parentElement}return!1}return{listHeight:v,listStyle:{overflow:"auto"},keyToIndex:c,itemsStyle:M(()=>{const{itemResizable:h}=e,m=Ue(y.value.sum());return O.value,[e.itemsStyle,{boxSizing:"content-box",width:Ue(r.value),height:h?"":m,minHeight:h?m:"",paddingTop:Ue(e.paddingTop),paddingBottom:Ue(e.paddingBottom)}]}),visibleItemsStyle:M(()=>(O.value,{transform:`translateY(${Ue(y.value.sum(w.value))})`})),viewportItems:b,listElRef:g,itemsElRef:I(null),scrollTo:F,handleListResize:ce,handleListScroll:oe,handleListWheel:se,handleItemResize:N}},render(){const{itemResizable:e,keyField:t,keyToIndex:o,visibleItemsTag:s}=this;return we(Ft,{onResize:this.handleListResize},{default:()=>{var r,c;return we("div",Te(this.$attrs,{class:["v-vl",this.showScrollbar&&"v-vl--show-scrollbar"],onScroll:this.handleListScroll,onWheel:this.handleListWheel,ref:"listElRef"}),[this.items.length!==0?we("div",{ref:"itemsElRef",class:"v-vl-items",style:this.itemsStyle},[we(s,Object.assign({class:"v-vl-visible-items",style:this.visibleItemsStyle},this.visibleItemsProps),{default:()=>{const{renderCol:u,renderItemWithCols:n}=this;return this.viewportItems.map(g=>{const v=g[t],p=o.get(v),y=u!=null?we(Bt,{index:p,item:g}):void 0,O=n!=null?we(Bt,{index:p,item:g}):void 0,S=this.$slots.default({item:g,renderedCols:y,renderedItemWithCols:O,index:p})[0];return e?we(Ft,{key:v,onResize:w=>this.handleItemResize(v,w)},{default:()=>S}):(S.key=v,S)})}})]):(c=(r=this.$slots).empty)===null||c===void 0?void 0:c.call(r)])}})}}),Se="v-hidden",cn=rt("[v-hidden]",{display:"none!important"}),$t=ge({name:"Overflow",props:{getCounter:Function,getTail:Function,updateCounter:Function,onUpdateCount:Function,onUpdateOverflow:Function},setup(e,{slots:t}){const o=I(null),s=I(null);function r(u){const{value:n}=o,{getCounter:g,getTail:v}=e;let p;if(g!==void 0?p=g():p=s.value,!n||!p)return;p.hasAttribute(Se)&&p.removeAttribute(Se);const{children:y}=n;if(u.showAllItemsBeforeCalculate)for(const B of y)B.hasAttribute(Se)&&B.removeAttribute(Se);const O=n.offsetWidth,S=[],w=t.tail?v?.():null;let b=w?w.offsetWidth:0,F=!1;const R=n.children.length-(t.tail?1:0);for(let B=0;B<R-1;++B){if(B<0)continue;const D=y[B];if(F){D.hasAttribute(Se)||D.setAttribute(Se,"");continue}else D.hasAttribute(Se)&&D.removeAttribute(Se);const N=D.offsetWidth;if(b+=N,S[B]=N,b>O){const{updateCounter:H}=e;for(let Q=B;Q>=0;--Q){const oe=R-1-Q;H!==void 0?H(oe):p.textContent=`${oe}`;const se=p.offsetWidth;if(b-=S[Q],b+se<=O||Q===0){F=!0,B=Q-1,w&&(B===-1?(w.style.maxWidth=`${O-se}px`,w.style.boxSizing="border-box"):w.style.maxWidth="");const{onUpdateCount:ce}=e;ce&&ce(oe);break}}}}const{onUpdateOverflow:k}=e;F?k!==void 0&&k(!0):(k!==void 0&&k(!1),p.setAttribute(Se,""))}const c=Ht();return cn.mount({id:"vueuc/overflow",head:!0,anchorMetaName:Dt,ssr:c}),Ye(()=>r({showAllItemsBeforeCalculate:!1})),{selfRef:o,counterRef:s,sync:r}},render(){const{$slots:e}=this;return zt(()=>this.sync({showAllItemsBeforeCalculate:!1})),we("div",{class:"v-overflow",ref:"selfRef"},[Xo(e,"default"),e.counter?e.counter():we("span",{style:{display:"inline-block"},ref:"counterRef"}),e.tail?e.tail():null])}});function dn(e){const{textColor2:t,primaryColorHover:o,primaryColorPressed:s,primaryColor:r,infoColor:c,successColor:u,warningColor:n,errorColor:g,baseColor:v,borderColor:p,opacityDisabled:y,tagColor:O,closeIconColor:S,closeIconColorHover:w,closeIconColorPressed:b,borderRadiusSmall:F,fontSizeMini:R,fontSizeTiny:k,fontSizeSmall:B,fontSizeMedium:D,heightMini:N,heightTiny:H,heightSmall:Q,heightMedium:oe,closeColorHover:se,closeColorPressed:ce,buttonColor2Hover:ne,buttonColor2Pressed:j,fontWeightStrong:h}=e;return{...So,closeBorderRadius:F,heightTiny:N,heightSmall:H,heightMedium:Q,heightLarge:oe,borderRadius:F,opacityDisabled:y,fontSizeTiny:R,fontSizeSmall:k,fontSizeMedium:B,fontSizeLarge:D,fontWeightStrong:h,textColorCheckable:t,textColorHoverCheckable:t,textColorPressedCheckable:t,textColorChecked:v,colorCheckable:"#0000",colorHoverCheckable:ne,colorPressedCheckable:j,colorChecked:r,colorCheckedHover:o,colorCheckedPressed:s,border:`1px solid ${p}`,textColor:t,color:O,colorBordered:"rgb(250, 250, 252)",closeIconColor:S,closeIconColorHover:w,closeIconColorPressed:b,closeColorHover:se,closeColorPressed:ce,borderPrimary:`1px solid ${J(r,{alpha:.3})}`,textColorPrimary:r,colorPrimary:J(r,{alpha:.12}),colorBorderedPrimary:J(r,{alpha:.1}),closeIconColorPrimary:r,closeIconColorHoverPrimary:r,closeIconColorPressedPrimary:r,closeColorHoverPrimary:J(r,{alpha:.12}),closeColorPressedPrimary:J(r,{alpha:.18}),borderInfo:`1px solid ${J(c,{alpha:.3})}`,textColorInfo:c,colorInfo:J(c,{alpha:.12}),colorBorderedInfo:J(c,{alpha:.1}),closeIconColorInfo:c,closeIconColorHoverInfo:c,closeIconColorPressedInfo:c,closeColorHoverInfo:J(c,{alpha:.12}),closeColorPressedInfo:J(c,{alpha:.18}),borderSuccess:`1px solid ${J(u,{alpha:.3})}`,textColorSuccess:u,colorSuccess:J(u,{alpha:.12}),colorBorderedSuccess:J(u,{alpha:.1}),closeIconColorSuccess:u,closeIconColorHoverSuccess:u,closeIconColorPressedSuccess:u,closeColorHoverSuccess:J(u,{alpha:.12}),closeColorPressedSuccess:J(u,{alpha:.18}),borderWarning:`1px solid ${J(n,{alpha:.35})}`,textColorWarning:n,colorWarning:J(n,{alpha:.15}),colorBorderedWarning:J(n,{alpha:.12}),closeIconColorWarning:n,closeIconColorHoverWarning:n,closeIconColorPressedWarning:n,closeColorHoverWarning:J(n,{alpha:.12}),closeColorPressedWarning:J(n,{alpha:.18}),borderError:`1px solid ${J(g,{alpha:.23})}`,textColorError:g,colorError:J(g,{alpha:.1}),colorBorderedError:J(g,{alpha:.08}),closeIconColorError:g,closeIconColorHoverError:g,closeIconColorPressedError:g,closeColorHoverError:J(g,{alpha:.12}),closeColorPressedError:J(g,{alpha:.18})}}const un={common:ko,self:dn};var hn={color:Object,type:{type:String,default:"default"},round:Boolean,size:String,closable:Boolean,disabled:{type:Boolean,default:void 0}},fn=W("tag",`
 --n-close-margin: var(--n-close-margin-top) var(--n-close-margin-right) var(--n-close-margin-bottom) var(--n-close-margin-left);
 white-space: nowrap;
 position: relative;
 box-sizing: border-box;
 cursor: default;
 display: inline-flex;
 align-items: center;
 flex-wrap: nowrap;
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 line-height: 1;
 height: var(--n-height);
 font-size: var(--n-font-size);
`,[le("strong",`
 font-weight: var(--n-font-weight-strong);
 `),A("border",`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),A("icon",`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),A("avatar",`
 display: flex;
 margin: 0 6px 0 0;
 `),A("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),le("round",`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[A("icon",`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),A("avatar",`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),le("closable",`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),le("icon, avatar",[le("round",`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),le("disabled",`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),le("checkable",`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[Be("disabled",[fe("&:hover","background-color: var(--n-color-hover-checkable);",[Be("checked","color: var(--n-text-color-hover-checkable);")]),fe("&:active","background-color: var(--n-color-pressed-checkable);",[Be("checked","color: var(--n-text-color-pressed-checkable);")])]),le("checked",`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[Be("disabled",[fe("&:hover","background-color: var(--n-color-checked-hover);"),fe("&:active","background-color: var(--n-color-checked-pressed);")])])])]);const vn=["onClick","onMouseenter","onMouseleave"],gn={...xe.props,...hn,bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function},bn=zo("n-tag");var mt=ge({name:"Tag",props:gn,slots:Object,setup(e){const t=I(null),{mergedBorderedRef:o,mergedClsPrefixRef:s,inlineThemeDisabled:r,mergedRtlRef:c,mergedComponentPropsRef:u}=Ge(e),n=M(()=>e.size||u?.value?.Tag?.size||"medium"),g=xe("Tag","-tag",fn,un,e,s);at(bn,{roundRef:re(e,"round")});function v(){if(!e.disabled&&e.checkable){const{checked:b,onCheckedChange:F,onUpdateChecked:R,"onUpdate:checked":k}=e;R&&R(!b),k&&k(!b),F&&F(!b)}}function p(b){if(e.triggerClickOnClose||b.stopPropagation(),!e.disabled){const{onClose:F}=e;F&&me(F,b)}}const y={setTextContent(b){const{value:F}=t;F&&(F.textContent=b)}},O=kt("Tag",c,s),S=M(()=>{const{type:b,color:{color:F,textColor:R}={}}=e,k=n.value,{common:{cubicBezierEaseInOut:B},self:{padding:D,closeMargin:N,borderRadius:H,opacityDisabled:Q,textColorCheckable:oe,textColorHoverCheckable:se,textColorPressedCheckable:ce,textColorChecked:ne,colorCheckable:j,colorHoverCheckable:h,colorPressedCheckable:m,colorChecked:L,colorCheckedHover:_,colorCheckedPressed:Z,closeBorderRadius:X,fontWeightStrong:V,[te("colorBordered",b)]:ee,[te("closeSize",k)]:q,[te("closeIconSize",k)]:ve,[te("fontSize",k)]:ue,[te("height",k)]:d,[te("color",b)]:$,[te("textColor",b)]:be,[te("border",b)]:Re,[te("closeIconColor",b)]:ke,[te("closeIconColorHover",b)]:pe,[te("closeIconColorPressed",b)]:he,[te("closeColorHover",b)]:ze,[te("closeColorPressed",b)]:Ce}}=g.value,ye=We(N);return{"--n-font-weight-strong":V,"--n-avatar-size-override":`calc(${d} - 8px)`,"--n-bezier":B,"--n-border-radius":H,"--n-border":Re,"--n-close-icon-size":ve,"--n-close-color-pressed":Ce,"--n-close-color-hover":ze,"--n-close-border-radius":X,"--n-close-icon-color":ke,"--n-close-icon-color-hover":pe,"--n-close-icon-color-pressed":he,"--n-close-icon-color-disabled":ke,"--n-close-margin-top":ye.top,"--n-close-margin-right":ye.right,"--n-close-margin-bottom":ye.bottom,"--n-close-margin-left":ye.left,"--n-close-size":q,"--n-color":F||(o.value?ee:$),"--n-color-checkable":j,"--n-color-checked":L,"--n-color-checked-hover":_,"--n-color-checked-pressed":Z,"--n-color-hover-checkable":h,"--n-color-pressed-checkable":m,"--n-font-size":ue,"--n-height":d,"--n-opacity-disabled":Q,"--n-padding":D,"--n-text-color":R||be,"--n-text-color-checkable":oe,"--n-text-color-checked":ne,"--n-text-color-hover-checkable":se,"--n-text-color-pressed-checkable":ce}}),w=r?Xe("tag",M(()=>{let b="";const{type:F,color:{color:R,textColor:k}={}}=e;return b+=F[0],b+=n.value[0],R&&(b+=`a${Tt(R)}`),k&&(b+=`b${Tt(k)}`),o.value&&(b+="c"),b}),S,e):void 0;return{...y,rtlEnabled:O,mergedClsPrefix:s,contentRef:t,mergedBordered:o,handleClick:v,handleCloseClick:p,cssVars:r?void 0:S,themeClass:w?.themeClass,onRender:w?.onRender}},render(){const{mergedClsPrefix:e,rtlEnabled:t,closable:o,color:{borderColor:s}={},round:r,onRender:c,$slots:u}=this;c?.();const n=it(u.avatar,v=>v&&(a(),C("div",{class:z(`${e}-tag__avatar`)},[x(()=>v)],2))),g=it(u.icon,v=>v&&(a(),C("div",{class:z(`${e}-tag__icon`)},[x(()=>v)],2)));return a(),C("div",{class:z([`${e}-tag`,this.themeClass,{[`${e}-tag--rtl`]:t,[`${e}-tag--strong`]:this.strong,[`${e}-tag--disabled`]:this.disabled,[`${e}-tag--checkable`]:this.checkable,[`${e}-tag--checked`]:this.checkable&&this.checked,[`${e}-tag--round`]:r,[`${e}-tag--avatar`]:n,[`${e}-tag--icon`]:g,[`${e}-tag--closable`]:o}]),style:He(this.cssVars),onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},[x(()=>g||n),de("span",{class:z(`${e}-tag__content`),ref:"contentRef"},[x(()=>this.$slots.default?.())],2),!this.checkable&&o?(a(),G(Ro,{key:0,clsPrefix:e,class:z(`${e}-tag__close`),disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:r,isButtonTag:this.internalCloseIsButtonTag,absolute:!0},null,8,["clsPrefix","class","disabled","onClick","focusable","round","isButtonTag"])):x(()=>null),!this.checkable&&this.mergedBordered?(a(),C("div",{key:2,class:z(`${e}-tag__border`),style:He({borderColor:s})},null,6)):x(()=>null)],46,vn)}});function _t(e){switch(typeof e){case"string":return e||void 0;case"number":return String(e);default:return}}function qt(e,t){t&&(Ye(()=>{const{value:o}=e;o&&gt.registerHandler(o,t)}),_e(e,(o,s)=>{s&&gt.unregisterHandler(s)},{deep:!1}),Vt(()=>{const{value:o}=e;o&&gt.unregisterHandler(o)}))}var pn=ge({props:{onFocus:Function,onBlur:Function},setup(e){return()=>(()=>{const t=xt("d16ead82505dc285");return a(),C("div",{style:"width: 0; height: 0",tabindex:0,onFocus:t[0]||(t[0]=o=>e.onFocus?.(o)),onBlur:t[1]||(t[1]=o=>e.onBlur?.(o))},null,32)})()}}),mn=pn,Et=ge({name:"NBaseSelectGroupHeader",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){const{renderLabelRef:e,renderOptionRef:t,labelFieldRef:o,nodePropsRef:s}=Rt(St);return{labelField:o,nodeProps:s,renderLabel:e,renderOption:t}},render(){const{clsPrefix:e,renderLabel:t,renderOption:o,nodeProps:s,tmNode:{rawNode:r}}=this,c=s?.(r),u=t?t(r,!1):Le(r[this.labelField],r,!1),n=(a(),C("div",Te(c,{class:[`${e}-base-select-group-header`,c?.class]}),[x(()=>u)],16));return r.render?r.render({node:n,option:r}):o?o({node:n,option:r,selected:!1}):n}}),Cn=ge({name:"Checkmark",render(){return(()=>{const e=xt("3c84eac8ae4e1f96");return e[0]||(e[0]=de("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16"},[de("g",{fill:"none"},[de("path",{d:"M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032z",fill:"currentColor"})])],-1))})()}});const yn=["onClick","onMouseenter","onMousemove"];function wn(e,t){return a(),G(Kt,{name:"fade-in-scale-up-transition"},{default:()=>e?(a(),G(Lt,{key:1,clsPrefix:t,class:z(`${t}-base-select-option__check`)},{default:()=>we(Cn)},1032,["clsPrefix","class"])):null},1024)}var At=ge({name:"NBaseSelectOption",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(e){const{valueRef:t,pendingTmNodeRef:o,multipleRef:s,valueSetRef:r,renderLabelRef:c,renderOptionRef:u,labelFieldRef:n,valueFieldRef:g,showCheckmarkRef:v,nodePropsRef:p,handleOptionClick:y,handleOptionMouseEnter:O}=Rt(St),S=$e(()=>{const{value:R}=o;return R?e.tmNode.key===R.key:!1});function w(R){const{tmNode:k}=e;k.disabled||y(R,k)}function b(R){const{tmNode:k}=e;k.disabled||O(R,k)}function F(R){const{tmNode:k}=e,{value:B}=S;k.disabled||B||O(R,k)}return{multiple:s,isGrouped:$e(()=>{const{tmNode:R}=e,{parent:k}=R;return k&&k.rawNode.type==="group"}),showCheckmark:v,nodeProps:p,isPending:S,isSelected:$e(()=>{const{value:R}=t,{value:k}=s;if(R===null)return!1;const B=e.tmNode.rawNode[g.value];if(k){const{value:D}=r;return D.has(B)}else return R===B}),labelField:n,renderLabel:c,renderOption:u,handleMouseMove:F,handleMouseEnter:b,handleClick:w}},render(){const{clsPrefix:e,tmNode:{rawNode:t},isSelected:o,isPending:s,isGrouped:r,showCheckmark:c,nodeProps:u,renderOption:n,renderLabel:g,handleClick:v,handleMouseEnter:p,handleMouseMove:y}=this,O=wn(o,e),S=g?[g(t,o),c&&O]:[Le(t[this.labelField],t,o),c&&O],w=u?.(t),b=(a(),C("div",Te(w,{class:[`${e}-base-select-option`,t.class,w?.class,{[`${e}-base-select-option--disabled`]:t.disabled,[`${e}-base-select-option--selected`]:o,[`${e}-base-select-option--grouped`]:r,[`${e}-base-select-option--pending`]:s,[`${e}-base-select-option--show-checkmark`]:c}],style:[w?.style||"",t.style||""],onClick:bt([v,w?.onClick]),onMouseenter:bt([p,w?.onMouseenter]),onMousemove:bt([y,w?.onMousemove])}),[de("div",{class:z(`${e}-base-select-option__content`)},[x(()=>S)],2)],16,yn));return t.render?t.render({node:b,option:t,selected:o}):n?n({node:b,option:t,selected:o}):b}}),xn=W("base-select-menu",`
 line-height: 1.5;
 outline: none;
 z-index: 0;
 position: relative;
 border-radius: var(--n-border-radius);
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 background-color: var(--n-color);
`,[W("scrollbar",`
 max-height: var(--n-height);
 `),W("virtual-list",`
 max-height: var(--n-height);
 `),W("base-select-option",`
 min-height: var(--n-option-height);
 font-size: var(--n-option-font-size);
 display: flex;
 align-items: center;
 `,[A("content",`
 z-index: 1;
 white-space: nowrap;
 text-overflow: ellipsis;
 overflow: hidden;
 `)]),W("base-select-group-header",`
 min-height: var(--n-option-height);
 font-size: .93em;
 display: flex;
 align-items: center;
 `),W("base-select-menu-option-wrapper",`
 position: relative;
 width: 100%;
 `),A("loading, empty",`
 display: flex;
 padding: 12px 32px;
 flex: 1;
 justify-content: center;
 `),A("loading",`
 color: var(--n-loading-color);
 font-size: var(--n-loading-size);
 `),A("header",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),A("action",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-top: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),W("base-select-group-header",`
 position: relative;
 cursor: default;
 padding: var(--n-option-padding);
 color: var(--n-group-header-text-color);
 `),W("base-select-option",`
 cursor: pointer;
 position: relative;
 padding: var(--n-option-padding);
 transition:
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 box-sizing: border-box;
 color: var(--n-option-text-color);
 opacity: 1;
 `,[le("show-checkmark",`
 padding-right: calc(var(--n-option-padding-right) + 20px);
 `),fe("&::before",`
 content: "";
 position: absolute;
 left: 4px;
 right: 4px;
 top: 0;
 bottom: 0;
 border-radius: var(--n-border-radius);
 transition: background-color .3s var(--n-bezier);
 `),fe("&:active",`
 color: var(--n-option-text-color-pressed);
 `),le("grouped",`
 padding-left: calc(var(--n-option-padding-left) * 1.5);
 `),le("pending",[fe("&::before",`
 background-color: var(--n-option-color-pending);
 `)]),le("selected",`
 color: var(--n-option-text-color-active);
 `,[fe("&::before",`
 background-color: var(--n-option-color-active);
 `),le("pending",[fe("&::before",`
 background-color: var(--n-option-color-active-pending);
 `)])]),le("disabled",`
 cursor: not-allowed;
 `,[Be("selected",`
 color: var(--n-option-text-color-disabled);
 `),le("selected",`
 opacity: var(--n-option-opacity-disabled);
 `)]),A("check",`
 font-size: 16px;
 position: absolute;
 right: calc(var(--n-option-padding-right) - 4px);
 top: calc(50% - 7px);
 color: var(--n-option-check-color);
 transition: color .3s var(--n-bezier);
 `,[Nt({enterScale:"0.5"})])])]);const kn=["tabindex","onFocusin","onFocusout","onKeyup","onKeydown","onMousedown","onMouseenter","onMouseleave"];var Sn=ge({name:"InternalSelectMenu",props:{...xe.props,clsPrefix:{type:String,required:!0},scrollable:{type:Boolean,default:!0},treeMate:{type:Object,required:!0},multiple:Boolean,size:{type:String,default:"medium"},value:{type:[String,Number,Array],default:null},autoPending:Boolean,virtualScroll:{type:Boolean,default:!0},show:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},loading:Boolean,focusable:Boolean,renderLabel:Function,renderOption:Function,nodeProps:Function,showCheckmark:{type:Boolean,default:!0},onMousedown:Function,onScroll:Function,onFocus:Function,onBlur:Function,onKeyup:Function,onKeydown:Function,onTabOut:Function,onMouseenter:Function,onMouseleave:Function,onResize:Function,resetMenuOnOptionsChange:{type:Boolean,default:!0},inlineThemeDisabled:Boolean,scrollbarProps:Object,onToggle:Function},setup(e){const{mergedClsPrefixRef:t,mergedRtlRef:o,mergedComponentPropsRef:s}=Ge(e),r=kt("InternalSelectMenu",o,t),c=xe("InternalSelectMenu","-internal-select-menu",xn,Io,e,re(e,"clsPrefix")),u=I(null),n=I(null),g=I(null),v=M(()=>e.treeMate.getFlattenedNodes()),p=M(()=>Mo(v.value)),y=I(null);function O(){const{treeMate:d}=e;let $=null;const{value:be}=e;be===null?$=d.getFirstAvailableNode():(e.multiple?$=d.getNode((be||[])[(be||[]).length-1]):$=d.getNode(be),(!$||$.disabled)&&($=d.getFirstAvailableNode())),_($||null)}function S(){const{value:d}=y;d&&!e.treeMate.getNode(d.key)&&(y.value=null)}let w;_e(()=>e.show,d=>{d?w=_e(()=>e.treeMate,()=>{e.resetMenuOnOptionsChange?(e.autoPending?O():S(),zt(Z)):S()},{immediate:!0}):w?.()},{immediate:!0}),Vt(()=>{w?.()});const b=M(()=>yt(c.value.self[te("optionHeight",e.size)])),F=M(()=>We(c.value.self[te("padding",e.size)])),R=M(()=>e.multiple&&Array.isArray(e.value)?new Set(e.value):new Set),k=M(()=>{const d=v.value;return d&&d.length===0}),B=M(()=>s?.value?.Select?.renderEmpty);function D(d){const{onToggle:$}=e;$&&$(d)}function N(d){const{onScroll:$}=e;$&&$(d)}function H(d){g.value?.sync(),N(d)}function Q(){g.value?.sync()}function oe(){const{value:d}=y;return d||null}function se(d,$){$.disabled||_($,!1)}function ce(d,$){$.disabled||D($)}function ne(d){qe(d,"action")||e.onKeyup?.(d)}function j(d){qe(d,"action")||e.onKeydown?.(d)}function h(d){e.onMousedown?.(d),!e.focusable&&d.preventDefault()}function m(){const{value:d}=y;d&&_(d.getNext({loop:!0}),!0)}function L(){const{value:d}=y;d&&_(d.getPrev({loop:!0}),!0)}function _(d,$=!1){y.value=d,$&&Z()}function Z(){const d=y.value;if(!d)return;const $=p.value(d.key);$!==null&&(e.virtualScroll?n.value?.scrollTo({index:$}):g.value?.scrollTo({index:$,elSize:b.value}))}function X(d){u.value?.contains(d.target)&&e.onFocus?.(d)}function V(d){u.value?.contains(d.relatedTarget)||e.onBlur?.(d)}at(St,{handleOptionMouseEnter:se,handleOptionClick:ce,valueSetRef:R,pendingTmNodeRef:y,nodePropsRef:re(e,"nodeProps"),showCheckmarkRef:re(e,"showCheckmark"),multipleRef:re(e,"multiple"),valueRef:re(e,"value"),renderLabelRef:re(e,"renderLabel"),renderOptionRef:re(e,"renderOption"),labelFieldRef:re(e,"labelField"),valueFieldRef:re(e,"valueField")}),at(Oo,u),Ye(()=>{const{value:d}=g;d&&d.sync()});const ee=M(()=>{const{size:d}=e,{common:{cubicBezierEaseInOut:$},self:{height:be,borderRadius:Re,color:ke,groupHeaderTextColor:pe,actionDividerColor:he,optionTextColorPressed:ze,optionTextColor:Ce,optionTextColorDisabled:ye,optionTextColorActive:De,optionOpacityDisabled:Ne,optionCheckColor:Pe,actionTextColor:Ie,optionColorPending:Ve,optionColorActive:Ke,loadingColor:je,loadingSize:Ee,optionColorActivePending:Ae,[te("optionFontSize",d)]:Me,[te("optionHeight",d)]:i,[te("optionPadding",d)]:E}}=c.value;return{"--n-height":be,"--n-action-divider-color":he,"--n-action-text-color":Ie,"--n-bezier":$,"--n-border-radius":Re,"--n-color":ke,"--n-option-font-size":Me,"--n-group-header-text-color":pe,"--n-option-check-color":Pe,"--n-option-color-pending":Ve,"--n-option-color-active":Ke,"--n-option-color-active-pending":Ae,"--n-option-height":i,"--n-option-opacity-disabled":Ne,"--n-option-text-color":Ce,"--n-option-text-color-active":De,"--n-option-text-color-disabled":ye,"--n-option-text-color-pressed":ze,"--n-option-padding":E,"--n-option-padding-left":We(E,"left"),"--n-option-padding-right":We(E,"right"),"--n-loading-color":je,"--n-loading-size":Ee}}),{inlineThemeDisabled:q}=e,ve=q?Xe("internal-select-menu",M(()=>e.size[0]),ee,e):void 0,ue={selfRef:u,next:m,prev:L,getPendingTmNode:oe};return qt(u,e.onResize),{mergedTheme:c,mergedClsPrefix:t,rtlEnabled:r,virtualListRef:n,scrollbarRef:g,itemSize:b,padding:F,flattenedNodes:v,empty:k,mergedRenderEmpty:B,virtualListContainer(){const{value:d}=n;return d?.listElRef},virtualListContent(){const{value:d}=n;return d?.itemsElRef},doScroll:N,handleFocusin:X,handleFocusout:V,handleKeyUp:ne,handleKeyDown:j,handleMouseDown:h,handleVirtualListResize:Q,handleVirtualListScroll:H,cssVars:q?void 0:ee,themeClass:ve?.themeClass,onRender:ve?.onRender,...ue}},render(){const{$slots:e,virtualScroll:t,clsPrefix:o,mergedTheme:s,themeClass:r,onRender:c}=this;return c?.(),a(),C("div",{ref:"selfRef",tabindex:this.focusable?0:-1,class:z([`${o}-base-select-menu`,`${o}-base-select-menu--${this.size}-size`,this.rtlEnabled&&`${o}-base-select-menu--rtl`,r,this.multiple&&`${o}-base-select-menu--multiple`]),style:He(this.cssVars),onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onKeyup:this.handleKeyUp,onKeydown:this.handleKeyDown,onMousedown:this.handleMouseDown,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},[x(()=>it(e.header,u=>u&&(a(),C("div",{class:z(`${o}-base-select-menu__header`),"data-header":!0,key:"header"},[x(()=>u)],2)))),this.loading?(a(),C("div",{key:0,class:z(`${o}-base-select-menu__loading`)},[(a(),G(Fo,{clsPrefix:o,strokeWidth:20},null,8,["clsPrefix"]))],2)):(a(),C(ie,{key:1},[this.empty?(a(),C("div",{key:1,class:z(`${o}-base-select-menu__empty`),"data-empty":!0},[x(()=>Po(e.empty,()=>[this.mergedRenderEmpty?.()||(a(),G(nn,{theme:s.peers.Empty,themeOverrides:s.peerOverrides.Empty,size:this.size},null,8,["theme","themeOverrides","size"]))]))],2)):(a(),G(To,Te({key:0,ref:"scrollbarRef",theme:s.peers.Scrollbar,themeOverrides:s.peerOverrides.Scrollbar,scrollable:this.scrollable,container:t?this.virtualListContainer:void 0,content:t?this.virtualListContent:void 0,onScroll:t?void 0:this.doScroll},this.scrollbarProps),{default:()=>t?(a(),G(sn,{key:1,ref:"virtualListRef",class:z(`${o}-virtual-list`),items:this.flattenedNodes,itemSize:this.itemSize,showScrollbar:!1,paddingTop:this.padding.top,paddingBottom:this.padding.bottom,onResize:this.handleVirtualListResize,onScroll:this.handleVirtualListScroll,itemResizable:!0},{default:({item:u})=>u.isGroup?(a(),G(Et,{key:u.key,clsPrefix:o,tmNode:u},null,8,["clsPrefix","tmNode"])):u.ignored?null:(a(),G(At,{clsPrefix:o,key:u.key,tmNode:u},null,8,["clsPrefix","tmNode"]))},1032,["class","items","itemSize","paddingTop","paddingBottom","onResize","onScroll"])):(a(),C("div",{key:4,class:z(`${o}-base-select-menu-option-wrapper`),style:He({paddingTop:this.padding.top,paddingBottom:this.padding.bottom})},[x(()=>this.flattenedNodes.map(u=>u.isGroup?(a(),G(Et,{key:u.key,clsPrefix:o,tmNode:u},null,8,["clsPrefix","tmNode"])):(a(),G(At,{clsPrefix:o,key:u.key,tmNode:u},null,8,["clsPrefix","tmNode"]))))],6))},1040,["theme","themeOverrides","scrollable","container","content","onScroll"]))],64)),x(()=>it(e.action,u=>u&&[(a(),C("div",{class:z(`${o}-base-select-menu__action`),"data-action":!0,key:"action"},[x(()=>u)],2)),(a(),G(mn,{onFocus:this.onTabOut,key:"focus-detector"},null,8,["onFocus"]))]))],46,kn)}});function st(e){return e.type==="group"}function Gt(e){return e.type==="ignored"}function Ct(e,t){try{return!!(1+t.toString().toLowerCase().indexOf(e.trim().toLowerCase()))}catch{return!1}}function Rn(e,t){return{getIsGroup:st,getIgnored:Gt,getKey(o){return st(o)?o.name||o.key||"key-required":o[e]},getChildren(o){return o[t]}}}function zn(e,t,o,s){if(!t)return e;function r(c){if(!Array.isArray(c))return[];const u=[];for(const n of c)if(st(n)){const g=r(n[s]);g.length&&u.push(Object.assign({},n,{[s]:g}))}else{if(Gt(n))continue;t(o,n)&&u.push(n)}return u}return r(e)}function Fn(e,t,o){const s=new Map;return e.forEach(r=>{st(r)?r[o].forEach(c=>{s.set(c[t],c)}):s.set(r[t],r)}),s}var Tn=fe([W("base-selection",`
 --n-padding-single: var(--n-padding-single-top) var(--n-padding-single-right) var(--n-padding-single-bottom) var(--n-padding-single-left);
 --n-padding-multiple: var(--n-padding-multiple-top) var(--n-padding-multiple-right) var(--n-padding-multiple-bottom) var(--n-padding-multiple-left);
 position: relative;
 z-index: auto;
 box-shadow: none;
 width: 100%;
 max-width: 100%;
 display: inline-block;
 vertical-align: bottom;
 border-radius: var(--n-border-radius);
 min-height: var(--n-height);
 line-height: 1.5;
 font-size: var(--n-font-size);
 `,[W("base-loading",`
 color: var(--n-loading-color);
 `),W("base-selection-tags","min-height: var(--n-height);"),A("border, state-border",`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 pointer-events: none;
 border: var(--n-border);
 border-radius: inherit;
 transition:
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `),A("state-border",`
 z-index: 1;
 border-color: #0000;
 `),W("base-suffix",`
 cursor: pointer;
 position: absolute;
 top: 50%;
 transform: translateY(-50%);
 right: 10px;
 `,[A("arrow",`
 font-size: var(--n-arrow-size);
 color: var(--n-arrow-color);
 transition: color .3s var(--n-bezier);
 `)]),W("base-selection-overlay",`
 display: flex;
 align-items: center;
 white-space: nowrap;
 pointer-events: none;
 position: absolute;
 top: 0;
 right: 0;
 bottom: 0;
 left: 0;
 padding: var(--n-padding-single);
 transition: color .3s var(--n-bezier);
 `,[A("wrapper",`
 flex-basis: 0;
 flex-grow: 1;
 overflow: hidden;
 text-overflow: ellipsis;
 `)]),W("base-selection-placeholder",`
 color: var(--n-placeholder-color);
 `,[A("inner",`
 max-width: 100%;
 overflow: hidden;
 `)]),W("base-selection-tags",`
 cursor: pointer;
 outline: none;
 box-sizing: border-box;
 position: relative;
 z-index: auto;
 display: flex;
 padding: var(--n-padding-multiple);
 flex-wrap: wrap;
 align-items: center;
 width: 100%;
 vertical-align: bottom;
 background-color: var(--n-color);
 border-radius: inherit;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),W("base-selection-label",`
 height: var(--n-height);
 display: inline-flex;
 width: 100%;
 vertical-align: bottom;
 cursor: pointer;
 outline: none;
 z-index: auto;
 box-sizing: border-box;
 position: relative;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 border-radius: inherit;
 background-color: var(--n-color);
 align-items: center;
 `,[W("base-selection-input",`
 font-size: inherit;
 line-height: inherit;
 outline: none;
 cursor: pointer;
 box-sizing: border-box;
 border:none;
 width: 100%;
 padding: var(--n-padding-single);
 background-color: #0000;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 caret-color: var(--n-caret-color);
 `,[A("content",`
 text-overflow: ellipsis;
 overflow: hidden;
 white-space: nowrap; 
 `)]),A("render-label",`
 color: var(--n-text-color);
 `)]),Be("disabled",[fe("&:hover",[A("state-border",`
 box-shadow: var(--n-box-shadow-hover);
 border: var(--n-border-hover);
 `)]),le("focus",[A("state-border",`
 box-shadow: var(--n-box-shadow-focus);
 border: var(--n-border-focus);
 `)]),le("active",[A("state-border",`
 box-shadow: var(--n-box-shadow-active);
 border: var(--n-border-active);
 `),W("base-selection-label","background-color: var(--n-color-active);"),W("base-selection-tags","background-color: var(--n-color-active);")])]),le("disabled","cursor: not-allowed;",[A("arrow",`
 color: var(--n-arrow-color-disabled);
 `),W("base-selection-label",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `,[W("base-selection-input",`
 cursor: not-allowed;
 color: var(--n-text-color-disabled);
 `),A("render-label",`
 color: var(--n-text-color-disabled);
 `)]),W("base-selection-tags",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `),W("base-selection-placeholder",`
 cursor: not-allowed;
 color: var(--n-placeholder-color-disabled);
 `)]),W("base-selection-input-tag",`
 height: calc(var(--n-height) - 6px);
 line-height: calc(var(--n-height) - 6px);
 outline: none;
 display: none;
 position: relative;
 margin-bottom: 3px;
 max-width: 100%;
 vertical-align: bottom;
 `,[A("input",`
 font-size: inherit;
 font-family: inherit;
 min-width: 1px;
 padding: 0;
 background-color: #0000;
 outline: none;
 border: none;
 max-width: 100%;
 overflow: hidden;
 width: 1em;
 line-height: inherit;
 cursor: pointer;
 color: var(--n-text-color);
 caret-color: var(--n-caret-color);
 `),A("mirror",`
 position: absolute;
 left: 0;
 top: 0;
 white-space: pre;
 visibility: hidden;
 user-select: none;
 -webkit-user-select: none;
 opacity: 0;
 `)]),["warning","error"].map(e=>le(`${e}-status`,[A("state-border",`border: var(--n-border-${e});`),Be("disabled",[fe("&:hover",[A("state-border",`
 box-shadow: var(--n-box-shadow-hover-${e});
 border: var(--n-border-hover-${e});
 `)]),le("active",[A("state-border",`
 box-shadow: var(--n-box-shadow-active-${e});
 border: var(--n-border-active-${e});
 `),W("base-selection-label",`background-color: var(--n-color-active-${e});`),W("base-selection-tags",`background-color: var(--n-color-active-${e});`)]),le("focus",[A("state-border",`
 box-shadow: var(--n-box-shadow-focus-${e});
 border: var(--n-border-focus-${e});
 `)])])]))]),W("base-selection-popover",`
 margin-bottom: -3px;
 display: flex;
 flex-wrap: wrap;
 margin-right: -8px;
 `),W("base-selection-tag-wrapper",`
 max-width: 100%;
 display: inline-flex;
 padding: 0 7px 3px 0;
 `,[fe("&:last-child","padding-right: 0;"),W("tag",`
 font-size: 14px;
 max-width: 100%;
 `,[A("content",`
 line-height: 1.25;
 text-overflow: ellipsis;
 overflow: hidden;
 `)])])]);const Pn=["disabled","value","autofocus","onBlur","onFocus","onKeydown","onInput","onCompositionstart","onCompositionend"],In=["tabindex"],Mn=["title"],On=["value","readonly","disabled","autofocus","onFocus","onBlur","onInput","onCompositionstart","onCompositionend"],Bn=["tabindex"],$n=["onClick","onMouseenter","onMouseleave","onKeydown","onFocusin","onFocusout","onMousedown"];var _n=ge({name:"InternalSelection",props:{...xe.props,clsPrefix:{type:String,required:!0},bordered:{type:Boolean,default:void 0},active:Boolean,pattern:{type:String,default:""},placeholder:String,selectedOption:{type:Object,default:null},selectedOptions:{type:Array,default:null},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},multiple:Boolean,filterable:Boolean,clearable:Boolean,disabled:Boolean,size:{type:String,default:"medium"},loading:Boolean,autofocus:Boolean,showArrow:{type:Boolean,default:!0},inputProps:Object,focused:Boolean,renderTag:Function,onKeydown:Function,onClick:Function,onBlur:Function,onFocus:Function,onDeleteOption:Function,maxTagCount:[String,Number],ellipsisTagPopoverProps:Object,onClear:Function,onPatternInput:Function,onPatternFocus:Function,onPatternBlur:Function,renderLabel:Function,status:String,inlineThemeDisabled:Boolean,ignoreComposition:{type:Boolean,default:!0},onResize:Function},setup(e){const{mergedClsPrefixRef:t,mergedRtlRef:o}=Ge(e),s=kt("InternalSelection",o,t),r=I(null),c=I(null),u=I(null),n=I(null),g=I(null),v=I(null),p=I(null),y=I(null),O=I(null),S=I(null),w=I(!1),b=I(!1),F=I(!1),R=xe("InternalSelection","-internal-selection",Tn,_o,e,re(e,"clsPrefix")),k=M(()=>e.clearable&&!e.disabled&&(F.value||e.active)),B=M(()=>e.selectedOption?e.renderTag?e.renderTag({option:e.selectedOption,handleClose:()=>{}}):e.renderLabel?e.renderLabel(e.selectedOption,!0):Le(e.selectedOption[e.labelField],e.selectedOption,!0):e.placeholder),D=M(()=>{const i=e.selectedOption;if(i)return i[e.labelField]}),N=M(()=>e.multiple?!!(Array.isArray(e.selectedOptions)&&e.selectedOptions.length):e.selectedOption!==null);function H(){const{value:i}=r;if(i){const{value:E}=c;E&&(E.style.width=`${i.offsetWidth}px`,e.maxTagCount!=="responsive"&&O.value?.sync({showAllItemsBeforeCalculate:!1}))}}function Q(){const{value:i}=S;i&&(i.style.display="none")}function oe(){const{value:i}=S;i&&(i.style.display="inline-block")}_e(re(e,"active"),i=>{i||Q()}),_e(re(e,"pattern"),()=>{e.multiple&&zt(H)});function se(i){const{onFocus:E}=e;E&&E(i)}function ce(i){const{onBlur:E}=e;E&&E(i)}function ne(i){const{onDeleteOption:E}=e;E&&E(i)}function j(i){const{onClear:E}=e;E&&E(i)}function h(i){const{onPatternInput:E}=e;E&&E(i)}function m(i){(!i.relatedTarget||!u.value?.contains(i.relatedTarget))&&se(i)}function L(i){u.value?.contains(i.relatedTarget)||ce(i)}function _(i){j(i)}function Z(){F.value=!0}function X(){F.value=!1}function V(i){!e.active||!e.filterable||i.target!==c.value&&i.preventDefault()}function ee(i){ne(i)}const q=I(!1);function ve(i){if(i.key==="Backspace"&&!q.value&&!e.pattern.length){const{selectedOptions:E}=e;E?.length&&ee(E[E.length-1])}}let ue=null;function d(i){const{value:E}=r;E&&(E.textContent=i.target.value,H()),e.ignoreComposition&&q.value?ue=i:h(i)}function $(){q.value=!0}function be(){q.value=!1,e.ignoreComposition&&h(ue),ue=null}function Re(i){b.value=!0,e.onPatternFocus?.(i)}function ke(i){b.value=!1,e.onPatternBlur?.(i)}function pe(){if(e.filterable)b.value=!1,v.value?.blur(),c.value?.blur();else if(e.multiple){const{value:i}=n;i?.blur()}else{const{value:i}=g;i?.blur()}}function he(){e.filterable?(b.value=!1,v.value?.focus()):e.multiple?n.value?.focus():g.value?.focus()}function ze(){const{value:i}=c;i&&(oe(),i.focus())}function Ce(){const{value:i}=c;i&&i.blur()}function ye(i){const{value:E}=p;E&&E.setTextContent(`+${i}`)}function De(){const{value:i}=y;return i}function Ne(){return c.value}let Pe=null;function Ie(){Pe!==null&&window.clearTimeout(Pe)}function Ve(){e.active||(Ie(),Pe=window.setTimeout(()=>{N.value&&(w.value=!0)},100))}function Ke(){Ie()}function je(i){i||(Ie(),w.value=!1)}_e(N,i=>{i||(w.value=!1)}),Ye(()=>{Yo(()=>{const i=v.value;i&&(e.disabled?i.removeAttribute("tabindex"):i.tabIndex=b.value?-1:0)})}),qt(u,e.onResize);const{inlineThemeDisabled:Ee}=e,Ae=M(()=>{const{size:i}=e,{common:{cubicBezierEaseInOut:E},self:{fontWeight:ct,borderRadius:dt,color:ut,placeholderColor:ht,textColor:Ze,paddingSingle:Je,paddingMultiple:Qe,caretColor:ft,colorDisabled:vt,textColorDisabled:et,placeholderColorDisabled:tt,colorActive:l,boxShadowFocus:f,boxShadowActive:T,boxShadowHover:P,border:K,borderFocus:U,borderHover:Y,borderActive:ae,arrowColor:Oe,arrowColorDisabled:Xt,loadingColor:Yt,colorActiveWarning:Zt,boxShadowFocusWarning:Jt,boxShadowActiveWarning:Qt,boxShadowHoverWarning:eo,borderWarning:to,borderFocusWarning:oo,borderHoverWarning:no,borderActiveWarning:lo,colorActiveError:ro,boxShadowFocusError:io,boxShadowActiveError:ao,boxShadowHoverError:so,borderError:co,borderFocusError:uo,borderHoverError:ho,borderActiveError:fo,clearColor:vo,clearColorHover:go,clearColorPressed:bo,clearSize:po,arrowSize:mo,[te("height",i)]:Co,[te("fontSize",i)]:yo}}=R.value,ot=We(Je),nt=We(Qe);return{"--n-bezier":E,"--n-border":K,"--n-border-active":ae,"--n-border-focus":U,"--n-border-hover":Y,"--n-border-radius":dt,"--n-box-shadow-active":T,"--n-box-shadow-focus":f,"--n-box-shadow-hover":P,"--n-caret-color":ft,"--n-color":ut,"--n-color-active":l,"--n-color-disabled":vt,"--n-font-size":yo,"--n-height":Co,"--n-padding-single-top":ot.top,"--n-padding-multiple-top":nt.top,"--n-padding-single-right":ot.right,"--n-padding-multiple-right":nt.right,"--n-padding-single-left":ot.left,"--n-padding-multiple-left":nt.left,"--n-padding-single-bottom":ot.bottom,"--n-padding-multiple-bottom":nt.bottom,"--n-placeholder-color":ht,"--n-placeholder-color-disabled":tt,"--n-text-color":Ze,"--n-text-color-disabled":et,"--n-arrow-color":Oe,"--n-arrow-color-disabled":Xt,"--n-loading-color":Yt,"--n-color-active-warning":Zt,"--n-box-shadow-focus-warning":Jt,"--n-box-shadow-active-warning":Qt,"--n-box-shadow-hover-warning":eo,"--n-border-warning":to,"--n-border-focus-warning":oo,"--n-border-hover-warning":no,"--n-border-active-warning":lo,"--n-color-active-error":ro,"--n-box-shadow-focus-error":io,"--n-box-shadow-active-error":ao,"--n-box-shadow-hover-error":so,"--n-border-error":co,"--n-border-focus-error":uo,"--n-border-hover-error":ho,"--n-border-active-error":fo,"--n-clear-size":po,"--n-clear-color":vo,"--n-clear-color-hover":go,"--n-clear-color-pressed":bo,"--n-arrow-size":mo,"--n-font-weight":ct}}),Me=Ee?Xe("internal-selection",M(()=>e.size[0]),Ae,e):void 0;return{mergedTheme:R,mergedClearable:k,mergedClsPrefix:t,rtlEnabled:s,patternInputFocused:b,filterablePlaceholder:B,label:D,selected:N,showTagsPanel:w,isComposing:q,counterRef:p,counterWrapperRef:y,patternInputMirrorRef:r,patternInputRef:c,selfRef:u,multipleElRef:n,singleElRef:g,patternInputWrapperRef:v,overflowRef:O,inputTagElRef:S,handleMouseDown:V,handleFocusin:m,handleClear:_,handleMouseEnter:Z,handleMouseLeave:X,handleDeleteOption:ee,handlePatternKeyDown:ve,handlePatternInputInput:d,handlePatternInputBlur:ke,handlePatternInputFocus:Re,handleMouseEnterCounter:Ve,handleMouseLeaveCounter:Ke,handleFocusout:L,handleCompositionEnd:be,handleCompositionStart:$,onPopoverUpdateShow:je,focus:he,focusInput:ze,blur:pe,blurInput:Ce,updateCounter:ye,getCounter:De,getTail:Ne,renderLabel:e.renderLabel,cssVars:Ee?void 0:Ae,themeClass:Me?.themeClass,onRender:Me?.onRender}},render(){const{status:e,multiple:t,size:o,disabled:s,filterable:r,maxTagCount:c,bordered:u,clsPrefix:n,ellipsisTagPopoverProps:g,onRender:v,renderTag:p,renderLabel:y}=this;v?.();const O=c==="responsive",S=typeof c=="number",w=O||S,b=(a(),G(Bo,null,{default:()=>(a(),G(Eo,{clsPrefix:n,loading:this.loading,showArrow:this.showArrow,showClear:this.mergedClearable&&this.selected,onClear:this.handleClear},{default:()=>this.$slots.arrow?.()},1032,["clsPrefix","loading","showArrow","showClear","onClear"]))},1024));let F;if(t){const{labelField:R}=this,k=j=>(a(),C("div",{class:z(`${n}-base-selection-tag-wrapper`),key:j.value},[p?(a(),C(ie,{key:0},[x(()=>p({option:j,handleClose:()=>{this.handleDeleteOption(j)}}))],64)):(a(),G(mt,{key:1,size:o,closable:!j.disabled,disabled:s,onClose:()=>{this.handleDeleteOption(j)},internalCloseIsButtonTag:!1,internalCloseFocusable:!1},{default:()=>y?y(j,!0):Le(j[R],j,!0)},1032,["size","closable","disabled","onClose"]))],2)),B=()=>(S?this.selectedOptions.slice(0,c):this.selectedOptions).map(k),D=r?(a(),C("div",{class:z(`${n}-base-selection-input-tag`),ref:"inputTagElRef",key:"__input-tag__"},[de("input",Te(this.inputProps,{ref:"patternInputRef",tabindex:-1,disabled:s,value:this.pattern,autofocus:this.autofocus,class:`${n}-base-selection-input-tag__input`,onBlur:this.handlePatternInputBlur,onFocus:this.handlePatternInputFocus,onKeydown:this.handlePatternKeyDown,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd}),null,16,Pn),de("span",{ref:"patternInputMirrorRef",class:z(`${n}-base-selection-input-tag__mirror`)},[x(()=>this.pattern)],2)],2)):null,N=O?()=>(a(),C("div",{class:z(`${n}-base-selection-tag-wrapper`),ref:"counterWrapperRef"},[(a(),G(mt,{size:o,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,onMouseleave:this.handleMouseLeaveCounter,disabled:s},null,8,["size","onMouseenter","onMouseleave","disabled"]))],2)):void 0;let H;if(S){const j=this.selectedOptions.length-c;j>0&&(H=(h=>(a(),C("div",{class:z(`${n}-base-selection-tag-wrapper`),key:"__counter__"},[(a(),G(mt,{size:o,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,disabled:s},{default:()=>`+${j}`},1032,["size","onMouseenter","disabled"]))],2)))())}const Q=O?r?(a(),G($t,{key:3,ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,getTail:this.getTail,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:B,counter:N,tail:()=>D},1032,["updateCounter","getCounter","getTail"])):(a(),G($t,{key:4,ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:B,counter:N},1032,["updateCounter","getCounter"])):S&&H?B().concat(H):B(),oe=w?()=>(a(),C("div",{class:z(`${n}-base-selection-popover`)},[O?(a(),C(ie,{key:0},[x(()=>B())],64)):(a(),C(ie,{key:1},[x(()=>this.selectedOptions.map(k))],64))],2)):void 0,se=w?{show:this.showTagsPanel,trigger:"hover",overlap:!0,placement:"top",width:"trigger",onUpdateShow:this.onPopoverUpdateShow,theme:this.mergedTheme.peers.Popover,themeOverrides:this.mergedTheme.peerOverrides.Popover,...g}:null,ce=!this.selected&&(!this.active||!this.pattern&&!this.isComposing)?(a(),C("div",{key:5,class:z(`${n}-base-selection-placeholder ${n}-base-selection-overlay`)},[de("div",{class:z(`${n}-base-selection-placeholder__inner`)},[x(()=>this.placeholder)],2)],2)):null,ne=r?(a(),C("div",{key:6,ref:"patternInputWrapperRef",class:z(`${n}-base-selection-tags`)},[x(()=>Q),O?x(()=>null):(a(),C(ie,{key:1},[x(()=>D)],64)),x(()=>b)],2)):(a(),C("div",{key:7,ref:"multipleElRef",class:z(`${n}-base-selection-tags`),tabindex:s?void 0:0},[x(()=>Q),x(()=>b)],10,In));F=(j=>(a(),C(ie,{key:8},[w?(a(),G($o,Te({key:0},se,{scrollable:!0,style:"max-height: calc(var(--v-target-height) * 6.6);"}),{trigger:()=>ne,default:oe},1040)):(a(),C(ie,{key:1},[x(()=>ne)],64)),x(()=>ce)],64)))()}else if(r){const R=this.pattern||this.isComposing,k=this.active?!R:!this.selected,B=this.active?!1:this.selected;F=(D=>(a(),C("div",{key:9,ref:"patternInputWrapperRef",class:z(`${n}-base-selection-label`),title:this.patternInputFocused?void 0:_t(this.label)},[de("input",Te(this.inputProps,{ref:"patternInputRef",class:`${n}-base-selection-input`,value:this.active?this.pattern:"",placeholder:"",readonly:s,disabled:s,tabindex:-1,autofocus:this.autofocus,onFocus:this.handlePatternInputFocus,onBlur:this.handlePatternInputBlur,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd}),null,16,On),B?(a(),C("div",{class:z(`${n}-base-selection-label__render-label ${n}-base-selection-overlay`),key:"input"},[de("div",{class:z(`${n}-base-selection-overlay__wrapper`)},[p?(a(),C(ie,{key:0},[x(()=>p({option:this.selectedOption,handleClose:()=>{}}))],64)):(a(),C(ie,{key:1},[y?(a(),C(ie,{key:0},[x(()=>y(this.selectedOption,!0))],64)):(a(),C(ie,{key:1},[x(()=>Le(this.label,this.selectedOption,!0))],64))],64))],2)],2)):x(()=>null),k?(a(),C("div",{class:z(`${n}-base-selection-placeholder ${n}-base-selection-overlay`),key:"placeholder"},[de("div",{class:z(`${n}-base-selection-overlay__wrapper`)},[x(()=>this.filterablePlaceholder)],2)],2)):x(()=>null),x(()=>b)],10,Mn)))()}else F=(R=>(a(),C("div",{key:10,ref:"singleElRef",class:z(`${n}-base-selection-label`),tabindex:this.disabled?void 0:0},[this.label!==void 0?(a(),C("div",{class:z(`${n}-base-selection-input`),title:_t(this.label),key:"input"},[de("div",{class:z(`${n}-base-selection-input__content`)},[p?(a(),C(ie,{key:0},[x(()=>p({option:this.selectedOption,handleClose:()=>{}}))],64)):(a(),C(ie,{key:1},[y?(a(),C(ie,{key:0},[x(()=>y(this.selectedOption,!0))],64)):(a(),C(ie,{key:1},[x(()=>Le(this.label,this.selectedOption,!0))],64))],64))],2)],10,["title"])):(a(),C("div",{class:z(`${n}-base-selection-placeholder ${n}-base-selection-overlay`),key:"placeholder"},[de("div",{class:z(`${n}-base-selection-placeholder__inner`)},[x(()=>this.placeholder)],2)],2)),x(()=>b)],10,Bn)))();return a(),C("div",{ref:"selfRef",class:z([`${n}-base-selection`,this.rtlEnabled&&`${n}-base-selection--rtl`,this.themeClass,e&&`${n}-base-selection--${e}-status`,{[`${n}-base-selection--active`]:this.active,[`${n}-base-selection--selected`]:this.selected||this.active&&this.pattern,[`${n}-base-selection--disabled`]:this.disabled,[`${n}-base-selection--multiple`]:this.multiple,[`${n}-base-selection--focus`]:this.focused}]),style:He(this.cssVars),onClick:this.onClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onKeydown:this.onKeydown,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onMousedown:this.handleMouseDown},[x(()=>F),u?(a(),C("div",{key:0,class:z(`${n}-base-selection__border`)},null,2)):x(()=>null),u?(a(),C("div",{key:2,class:z(`${n}-base-selection__state-border`)},null,2)):x(()=>null)],46,$n)}}),En=fe([W("select",`
 z-index: auto;
 outline: none;
 width: 100%;
 position: relative;
 font-weight: var(--n-font-weight);
 `),W("select-menu",`
 margin: 4px 0;
 box-shadow: var(--n-menu-box-shadow);
 `,[Nt({originalTransition:"background-color .3s var(--n-bezier), box-shadow .3s var(--n-bezier)"})])]);const An={...xe.props,to:wt.propTo,bordered:{type:Boolean,default:void 0},clearable:Boolean,clearCreatedOptionsOnClear:{type:Boolean,default:!0},clearFilterAfterSelect:{type:Boolean,default:!0},options:{type:Array,default:()=>[]},defaultValue:{type:[String,Number,Array],default:null},keyboard:{type:Boolean,default:!0},value:[String,Number,Array],placeholder:String,menuProps:Object,multiple:Boolean,size:String,menuSize:{type:String},filterable:Boolean,disabled:{type:Boolean,default:void 0},remote:Boolean,loading:Boolean,filter:Function,placement:{type:String,default:"bottom-start"},widthMode:{type:String,default:"trigger"},tag:Boolean,onCreate:Function,fallbackOption:{type:[Function,Boolean],default:void 0},show:{type:Boolean,default:void 0},showArrow:{type:Boolean,default:!0},maxTagCount:[Number,String],ellipsisTagPopoverProps:Object,consistentMenuWidth:{type:Boolean,default:!0},virtualScroll:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},childrenField:{type:String,default:"children"},renderLabel:Function,renderOption:Function,renderTag:Function,"onUpdate:value":[Function,Array],inputProps:Object,nodeProps:Function,ignoreComposition:{type:Boolean,default:!0},showOnFocus:Boolean,onUpdateValue:[Function,Array],onBlur:[Function,Array],onClear:[Function,Array],onFocus:[Function,Array],onScroll:[Function,Array],onSearch:[Function,Array],onUpdateShow:[Function,Array],"onUpdate:show":[Function,Array],displayDirective:{type:String,default:"show"},resetMenuOnOptionsChange:{type:Boolean,default:!0},status:String,showCheckmark:{type:Boolean,default:!0},scrollbarProps:Object,onChange:[Function,Array],items:Array};var Nn=ge({name:"Select",props:An,slots:Object,setup(e){const{mergedClsPrefixRef:t,mergedBorderedRef:o,namespaceRef:s,inlineThemeDisabled:r,mergedComponentPropsRef:c}=Ge(e),u=xe("Select","-select",En,Ko,e,t),n=I(e.defaultValue),g=re(e,"value"),v=Pt(g,n),p=I(!1),y=I(""),O=Do(e,["items","options"]),S=I([]),w=I([]),b=M(()=>w.value.concat(S.value).concat(O.value)),F=M(()=>{const{filter:l}=e;if(l)return l;const{labelField:f,valueField:T}=e;return(P,K)=>{if(!K)return!1;const U=K[f];if(typeof U=="string")return Ct(P,U);const Y=K[T];return typeof Y=="string"?Ct(P,Y):typeof Y=="number"?Ct(P,String(Y)):!1}}),R=M(()=>{if(e.remote)return O.value;{const{value:l}=b,{value:f}=y;return!f.length||!e.filterable?l:zn(l,F.value,f,e.childrenField)}}),k=M(()=>{const{valueField:l,childrenField:f}=e,T=Rn(l,f);return jo(R.value,T)}),B=M(()=>Fn(b.value,e.valueField,e.childrenField)),D=I(!1),N=Pt(re(e,"show"),D),H=I(null),Q=I(null),oe=I(null),{localeRef:se}=Wt("Select"),ce=M(()=>e.placeholder??se.value.placeholder),ne=[],j=I(new Map),h=M(()=>{const{fallbackOption:l}=e;if(l===void 0){const{labelField:f,valueField:T}=e;return P=>({[f]:String(P),[T]:P})}return l===!1?!1:f=>Object.assign(l(f),{value:f})});function m(l){const f=e.remote,{value:T}=j,{value:P}=B,{value:K}=h,U=[];return l.forEach(Y=>{if(P.has(Y))U.push(P.get(Y));else if(f&&T.has(Y))U.push(T.get(Y));else if(K){const ae=K(Y);ae&&U.push(ae)}}),U}const L=M(()=>{if(e.multiple){const{value:l}=v;return Array.isArray(l)?m(l):[]}return null}),_=M(()=>{const{value:l}=v;return!e.multiple&&!Array.isArray(l)?l===null?null:m([l])[0]||null:null}),Z=Lo(e,{mergedSize:l=>{const{size:f}=e;if(f)return f;const{mergedSize:T}=l||{};if(T?.value)return T.value;const P=c?.value?.Select?.size;return P||"medium"}}),{mergedSizeRef:X,mergedDisabledRef:V,mergedStatusRef:ee}=Z;function q(l,f){const{onChange:T,"onUpdate:value":P,onUpdateValue:K}=e,{nTriggerFormChange:U,nTriggerFormInput:Y}=Z;T&&me(T,l,f),K&&me(K,l,f),P&&me(P,l,f),n.value=l,U(),Y()}function ve(l){const{onBlur:f}=e,{nTriggerFormBlur:T}=Z;f&&me(f,l),T()}function ue(){const{onClear:l}=e;l&&me(l)}function d(l){const{onFocus:f,showOnFocus:T}=e,{nTriggerFormFocus:P}=Z;f&&me(f,l),P(),T&&pe()}function $(l){const{onSearch:f}=e;f&&me(f,l)}function be(l){const{onScroll:f}=e;f&&me(f,l)}function Re(){const{remote:l,multiple:f}=e;if(l){const{value:T}=j;if(f){const{valueField:P}=e;L.value?.forEach(K=>{T.set(K[P],K)})}else{const P=_.value;P&&T.set(P[e.valueField],P)}}}function ke(l){const{onUpdateShow:f,"onUpdate:show":T}=e;f&&me(f,l),T&&me(T,l),D.value=l}function pe(){V.value||(ke(!0),D.value=!0,e.filterable&&Qe())}function he(){ke(!1)}function ze(){y.value="",w.value=ne}const Ce=I(!1);function ye(){e.filterable&&(Ce.value=!0)}function De(){e.filterable&&(Ce.value=!1,N.value||ze())}function Ne(){V.value||(N.value?e.filterable?Qe():he():pe())}function Pe(l){oe.value?.selfRef?.contains(l.relatedTarget)||(p.value=!1,ve(l),he())}function Ie(l){d(l),p.value=!0}function Ve(){p.value=!0}function Ke(l){H.value?.$el.contains(l.relatedTarget)||(p.value=!1,ve(l),he())}function je(){H.value?.focus(),he()}function Ee(l){N.value&&(H.value?.$el.contains(Ho(l))||he())}function Ae(l){if(!Array.isArray(l))return[];if(h.value)return Array.from(l);{const{remote:f}=e,{value:T}=B;if(f){const{value:P}=j;return l.filter(K=>T.has(K)||P.has(K))}else return l.filter(P=>T.has(P))}}function Me(l){i(l.rawNode)}function i(l){if(V.value)return;const{tag:f,remote:T,clearFilterAfterSelect:P,valueField:K}=e;if(f&&!T){const{value:U}=w,Y=U[0]||null;if(Y){const ae=S.value;ae.length?ae.push(Y):S.value=[Y],w.value=ne}}if(T&&j.value.set(l[K],l),e.multiple){const U=Ae(v.value),Y=U.findIndex(ae=>ae===l[K]);if(~Y){if(U.splice(Y,1),f&&!T){const ae=E(l[K]);~ae&&(S.value.splice(ae,1),P&&(y.value=""))}}else U.push(l[K]),P&&(y.value="");q(U,m(U))}else{if(f&&!T){const U=E(l[K]);~U?S.value=[S.value[U]]:S.value=ne}Je(),he(),q(l[K],l)}}function E(l){return S.value.findIndex(f=>f[e.valueField]===l)}function ct(l){N.value||pe();const{value:f}=l.target;y.value=f;const{tag:T,remote:P}=e;if($(f),T&&!P){if(!f){w.value=ne;return}const{onCreate:K}=e,U=K?K(f):{[e.labelField]:f,[e.valueField]:f},{valueField:Y,labelField:ae}=e;O.value.some(Oe=>Oe[Y]===U[Y]||Oe[ae]===U[ae])||S.value.some(Oe=>Oe[Y]===U[Y]||Oe[ae]===U[ae])?w.value=ne:w.value=[U]}}function dt(l){l.stopPropagation();const{multiple:f,tag:T,remote:P,clearCreatedOptionsOnClear:K}=e;!f&&e.filterable&&he(),T&&!P&&K&&(S.value=ne),ue(),f?q([],[]):q(null,null)}function ut(l){!qe(l,"action")&&!qe(l,"empty")&&!qe(l,"header")&&l.preventDefault()}function ht(l){be(l)}function Ze(l){if(!e.keyboard){l.preventDefault();return}switch(l.key){case" ":if(e.filterable)break;l.preventDefault();case"Enter":if(!H.value?.isComposing){if(N.value){const f=oe.value?.getPendingTmNode();f?Me(f):e.filterable||(he(),Je())}else if(pe(),e.tag&&Ce.value){const f=w.value[0];if(f){const T=f[e.valueField],{value:P}=v;e.multiple&&Array.isArray(P)&&P.includes(T)||i(f)}}}l.preventDefault();break;case"ArrowUp":if(l.preventDefault(),e.loading)return;N.value&&oe.value?.prev();break;case"ArrowDown":if(l.preventDefault(),e.loading)return;N.value?oe.value?.next():pe();break;case"Escape":N.value&&(Uo(l),he()),H.value?.focus()}}function Je(){H.value?.focus()}function Qe(){H.value?.focusInput()}function ft(){N.value&&Q.value?.syncPosition()}Re(),_e(re(e,"options"),Re);const vt={focus:()=>{H.value?.focus()},focusInput:()=>{H.value?.focusInput()},blur:()=>{H.value?.blur()},blurInput:()=>{H.value?.blurInput()}},et=M(()=>{const{self:{menuBoxShadow:l}}=u.value;return{"--n-menu-box-shadow":l}}),tt=r?Xe("select",void 0,et,e):void 0;return{...vt,mergedStatus:ee,mergedClsPrefix:t,mergedBordered:o,namespace:s,treeMate:k,isMounted:Wo(),triggerRef:H,menuRef:oe,pattern:y,uncontrolledShow:D,mergedShow:N,adjustedTo:wt(e),uncontrolledValue:n,mergedValue:v,followerRef:Q,localizedPlaceholder:ce,selectedOption:_,selectedOptions:L,mergedSize:X,mergedDisabled:V,focused:p,activeWithoutMenuOpen:Ce,inlineThemeDisabled:r,onTriggerInputFocus:ye,onTriggerInputBlur:De,handleTriggerOrMenuResize:ft,handleMenuFocus:Ve,handleMenuBlur:Ke,handleMenuTabOut:je,handleTriggerClick:Ne,handleToggle:Me,handleDeleteOption:i,handlePatternInput:ct,handleClear:dt,handleTriggerBlur:Pe,handleTriggerFocus:Ie,handleKeydown:Ze,handleMenuAfterLeave:ze,handleMenuClickOutside:Ee,handleMenuScroll:ht,handleMenuKeydown:Ze,handleMenuMousedown:ut,mergedTheme:u,cssVars:r?void 0:et,themeClass:tt?.themeClass,onRender:tt?.onRender}},render(){return a(),C("div",{class:z(`${this.mergedClsPrefix}-select`)},[Zo(Ao,null,{_:1,default:Fe(()=>[(a(),G(No,null,{_:1,default:Fe(()=>(a(),G(_n,{ref:"triggerRef",inlineThemeDisabled:this.inlineThemeDisabled,status:this.mergedStatus,inputProps:this.inputProps,clsPrefix:this.mergedClsPrefix,showArrow:this.showArrow,maxTagCount:this.maxTagCount,ellipsisTagPopoverProps:this.ellipsisTagPopoverProps,bordered:this.mergedBordered,active:this.activeWithoutMenuOpen||this.mergedShow,pattern:this.pattern,placeholder:this.localizedPlaceholder,selectedOption:this.selectedOption,selectedOptions:this.selectedOptions,multiple:this.multiple,renderTag:this.renderTag,renderLabel:this.renderLabel,filterable:this.filterable,clearable:this.clearable,disabled:this.mergedDisabled,size:this.mergedSize,theme:this.mergedTheme.peers.InternalSelection,labelField:this.labelField,valueField:this.valueField,themeOverrides:this.mergedTheme.peerOverrides.InternalSelection,loading:this.loading,focused:this.focused,onClick:this.handleTriggerClick,onDeleteOption:this.handleDeleteOption,onPatternInput:this.handlePatternInput,onClear:this.handleClear,onBlur:this.handleTriggerBlur,onFocus:this.handleTriggerFocus,onKeydown:this.handleKeydown,onPatternBlur:this.onTriggerInputBlur,onPatternFocus:this.onTriggerInputFocus,onResize:this.handleTriggerOrMenuResize,ignoreComposition:this.ignoreComposition},{_:1,arrow:Fe(()=>[this.$slots.arrow?.()])},8,["inlineThemeDisabled","status","inputProps","clsPrefix","showArrow","maxTagCount","ellipsisTagPopoverProps","bordered","active","pattern","placeholder","selectedOption","selectedOptions","multiple","renderTag","renderLabel","filterable","clearable","disabled","size","theme","labelField","valueField","themeOverrides","loading","focused","onClick","onDeleteOption","onPatternInput","onClear","onBlur","onFocus","onKeydown","onPatternBlur","onPatternFocus","onResize","ignoreComposition"])))})),(a(),G(Vo,{ref:"followerRef",show:this.mergedShow,to:this.adjustedTo,teleportDisabled:this.adjustedTo===wt.tdkey,containerClass:this.namespace,width:this.consistentMenuWidth?"target":void 0,minWidth:"target",placement:this.placement},{_:1,default:Fe(()=>(a(),G(Kt,{name:"fade-in-scale-up-transition",appear:this.isMounted,onAfterLeave:this.handleMenuAfterLeave},{_:1,default:Fe(()=>this.mergedShow||this.displayDirective==="show"?(this.onRender?.(),Jo((a(),G(Sn,Te(this.menuProps,{ref:"menuRef",onResize:this.handleTriggerOrMenuResize,inlineThemeDisabled:this.inlineThemeDisabled,virtualScroll:this.consistentMenuWidth&&this.virtualScroll,class:[`${this.mergedClsPrefix}-select-menu`,this.themeClass,this.menuProps?.class],clsPrefix:this.mergedClsPrefix,focusable:!0,labelField:this.labelField,valueField:this.valueField,autoPending:!0,nodeProps:this.nodeProps,theme:this.mergedTheme.peers.InternalSelectMenu,themeOverrides:this.mergedTheme.peerOverrides.InternalSelectMenu,treeMate:this.treeMate,multiple:this.multiple,size:this.menuSize,renderOption:this.renderOption,renderLabel:this.renderLabel,value:this.mergedValue,style:[this.menuProps?.style,this.cssVars],onToggle:this.handleToggle,onScroll:this.handleMenuScroll,onFocus:this.handleMenuFocus,onBlur:this.handleMenuBlur,onKeydown:this.handleMenuKeydown,onTabOut:this.handleMenuTabOut,onMousedown:this.handleMenuMousedown,show:this.mergedShow,showCheckmark:this.showCheckmark,resetMenuOnOptionsChange:this.resetMenuOnOptionsChange,scrollbarProps:this.scrollbarProps}),{_:1,empty:Fe(()=>[this.$slots.empty?.()]),header:Fe(()=>[this.$slots.header?.()]),action:Fe(()=>[this.$slots.action?.()])},16,["onResize","inlineThemeDisabled","virtualScroll","class","clsPrefix","labelField","valueField","nodeProps","theme","themeOverrides","treeMate","multiple","size","renderOption","renderLabel","value","style","onToggle","onScroll","onFocus","onBlur","onKeydown","onTabOut","onMousedown","show","showCheckmark","resetMenuOnOptionsChange","scrollbarProps"])),this.displayDirective==="show"?[[Qo,this.mergedShow],[It,this.handleMenuClickOutside,void 0,{capture:!0}]]:[[It,this.handleMenuClickOutside,void 0,{capture:!0}]])):null)},8,["appear","onAfterLeave"])))},8,["show","to","teleportDisabled","containerClass","width","placement"]))])})],2)}});export{nn as E,Nn as S,mt as T,sn as V,Sn as a,Rn as c,mn as f};

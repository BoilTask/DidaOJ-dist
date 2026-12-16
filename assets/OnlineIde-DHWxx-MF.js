import{d as ve,u as be,bD as ye,am as he,bE as ke,ap as j,ar as we,S as Se,_ as Ee}from"./index-_WeR9IDQ.js";import{l as Ie,a as Ce}from"./monaco-B06Q11Nx.js";import{u as De,_ as Pe,W as Le,R as X,a as q}from"./WorkbenchSplit.vue_vue_type_style_index_0_lang-YlDDxIlp.js";import{a7 as Q,e as Te,a8 as xe,a9 as Re,a4 as Ne,B as Be,i as We,aa as Oe}from"./vendor-tdesign-CPUFEtV4.js";import{l as Ae,r as _,w as Z,o as Ke,d as Me,I as n,a0 as k,k as o,U as l,W as a,E as C,n as D,R as w,$ as ee}from"./vendor-vue-dtKwQXmG.js";import"./vite-preload-ckwbz45p.js";import"./vendor-utils-Bufj0WdC.js";import"./vendor-DuzHI9gb.js";import"./vendor-hljs-r9KcB4gT.js";import"./vendor-echarts-Ac9JF16n.js";import"./vendor-common-CbCCU_Op.js";const Fe="ide_workbench_layout_v1",Ve=["code","run"],ze={code:"代码编辑",run:"运行区域"},ae=[{key:"default",label:"左右并排"},{key:"stack",label:"上下堆叠"}];ae.map(p=>p.key);function Ue(p){switch(p){case"default":return{kind:"split",id:"ide-main-row",dir:"row",ratio:.5,a:{kind:"pane",pane:"code"},b:{kind:"pane",pane:"run"}};case"stack":return{kind:"split",id:"ide-main-col",dir:"col",ratio:.55,a:{kind:"pane",pane:"code"},b:{kind:"pane",pane:"run"}};default:{const v=p;throw new Error(`Unknown IDE workbench preset: ${String(v)}`)}}}const $e={key:0,class:"ide-mobile"},Ge={class:"ide-mobile-code-tab"},He={class:"ide-mobile-toolbar"},Je={class:"ide-editor-wrap ide-mobile-editor-wrap"},Ye={key:0,class:"ide-editor-loading"},je={class:"ide-mobile-run-tab"},Xe={key:1,class:"ide-page"},qe={class:"ide-topbar"},Qe={class:"ide-topbar-main"},Ze={class:"ide-brand-mark","aria-hidden":"true"},en={class:"ide-topbar-right"},nn={class:"ide-layout-control"},tn=["data-ide-layout"],an={class:"ide-editor-wrap"},on={key:0,class:"ide-editor-loading"},ne="ide_selected_language_v1",sn="ide_code_draft_v1:",te="ide",P="code",rn="run",ln=Ae({__name:"OnlineIde",setup(p){const{isMobile:v}=ve(),{globalProperties:oe}=be(),L=ye(),T=he(),r=_(ke.Cpp),S=_(P),g=_(!0),b=_(null);let s=null,y=0;function h(t){return we(t)||"text"}function x(t){return`${sn}${String(t)}`}function E(t){switch(h(t)){case"cpp":return`#include <iostream>
using namespace std;

int main() {
    
    return 0;
}
`;case"c":return`#include <stdio.h>

int main() {
    
    return 0;
}
`;case"java":return`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
    }
}
`;case"python":return`import sys


def main():
    data = sys.stdin.read()
    

if __name__ == "__main__":
    main()
`;case"go":return`package main

import "fmt"

func main() {
    var x int
    fmt.Scan(&x)
    _ = x
}
`;case"typescript":return`let input = '';
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  
});
`;default:return`// 在这里编写代码
`}}function se(t){try{const e=localStorage.getItem(x(t));return e!==null?e:E(t)}catch{return E(t)}}function I(t,e){try{localStorage.setItem(x(t),e)}catch(d){console.warn("Failed to save IDE draft:",d)}}function R(){return(s==null?void 0:s.getValue())??""}function N(){y+=1,s&&(s.dispose(),s=null)}async function ie(){N();const t=y;if(!b.value)return;g.value=!0;const d=r.value;try{const c=await Ie(h(d));if(t!==y||d!==r.value)return;const m=b.value;if(!m)return;const u=c.editor.create(m,{value:se(d),language:h(d),minimap:{enabled:!1},colorDecorators:!0,theme:"vs-dark",automaticLayout:!0,fontSize:13,tabSize:4,scrollBeyondLastLine:!1,autoIndent:"keep",padding:{top:10,bottom:10}});s=u,u.onDidChangeModelContent(()=>{u===s&&I(d,u.getValue())}),g.value=!1}catch(c){console.error("Failed to load Monaco editor for IDE:",c),g.value=!1}}function f(){D(()=>{ie()})}async function B(t){const e=typeof t=="number"?t:Number(t);if(!(!j(e)||e===r.value)){s&&I(r.value,s.getValue()),r.value=e;try{localStorage.setItem(ne,String(e))}catch{}await Ce(h(r.value)),f()}}function W(){const t=r.value,e=E(t);I(t,e),s&&s.setValue(e),Se(oe,"已重置为初始模板")}const re=ae.map(t=>({key:t.key,label:t.label,build:()=>Ue(t.key)})),O=_(null),{layoutName:A,focusPane:K,ghost:le,presetOptions:de,displayedLayout:ue,dragSourcePane:M,swapTargetPane:F,snapActiveEdge:ce,dragMoved:pe,dragSourceTitle:ge,activeSplitId:fe,swapHint:V,onPresetChange:me,toggleFocus:z,pointerDown:U,pointerMove:$,pointerUp:G,pointerCancel:H,keyDown:J}=De({storageKey:Fe,paneIds:Ve,presets:re,titles:ze,workspaceRef:O,onStructureChange:f,onResize:()=>{D(()=>{s==null||s.layout()})}});return Z(S,t=>{t===P&&D(()=>{s?s.layout():f()})}),Z(v,()=>{f()}),Ke(()=>{L.setFooterShow(!1);try{const t=localStorage.getItem(ne),e=t===null?NaN:Number(t);j(e)&&(r.value=e)}catch{}f()}),Me(()=>{N(),y+=1,L.$patch({showFooter:!0})}),(t,e)=>{const d=Te,c=Be,m=Ne,u=We,Y=Re,_e=xe;return n(v)?(w(),k("div",$e,[o(_e,{modelValue:S.value,"onUpdate:modelValue":e[0]||(e[0]=i=>S.value=i),class:"ide-mobile-tabs"},{default:l(()=>[o(Y,{value:P,label:"代码","destroy-on-hide":!1},{default:l(()=>[a("div",Ge,[a("div",He,[e[9]||(e[9]=a("span",{class:"ide-language-label"},"语言",-1)),o(d,{class:"ide-language-select",value:r.value,size:"small","auto-width":"",options:n(T),"aria-label":"编程语言",onChange:B},null,8,["value","options"]),o(m,{content:"重置为当前语言的初始代码模板？当前草稿会被清空。","confirm-btn":"重置",onConfirm:W},{default:l(()=>[o(c,{size:"small",variant:"text",theme:"danger"},{default:l(()=>[...e[8]||(e[8]=[C("重置代码",-1)])]),_:1})]),_:1})]),a("div",Je,[a("div",{ref_key:"editorContainerRef",ref:b,class:"ide-editor"},null,512),g.value?(w(),k("div",Ye,[o(u,{text:"加载代码编辑器...",indicator:"",size:"24px"})])):ee("",!0)])])]),_:1}),o(Y,{value:rn,label:"运行","destroy-on-hide":!1},{default:l(()=>[a("div",je,[o(X,{"storage-key":te,language:r.value,"get-code":R},null,8,["language"])])]),_:1})]),_:1},8,["modelValue"])])):(w(),k("div",Xe,[a("header",qe,[a("div",Qe,[a("span",Ze,[o(n(Q),{size:"17px"})]),e[10]||(e[10]=a("h1",{class:"ide-title"},"在线编程",-1)),e[11]||(e[11]=a("span",{class:"ide-subtitle"},"写代码、跑样例，草稿与记录只留在当前浏览器",-1))]),a("div",en,[e[13]||(e[13]=a("span",{class:"ide-saved"},[a("span",{class:"ide-saved-dot","aria-hidden":"true"}),C("草稿自动保存")],-1)),a("span",nn,[e[12]||(e[12]=a("span",{class:"ide-layout-label"},"布局",-1)),o(d,{class:"ide-layout-select",size:"small","auto-width":"",value:n(A),options:n(de),"aria-label":"预设布局",onChange:n(me)},null,8,["value","options","onChange"])])])]),a("div",{ref_key:"workspaceRef",ref:O,class:"ide-workspace","data-ide-layout":n(A),onPointerdown:e[3]||(e[3]=(...i)=>n(U)&&n(U)(...i)),onPointermove:e[4]||(e[4]=(...i)=>n($)&&n($)(...i)),onPointerup:e[5]||(e[5]=(...i)=>n(G)&&n(G)(...i)),onPointercancel:e[6]||(e[6]=(...i)=>n(H)&&n(H)(...i)),onKeydown:e[7]||(e[7]=(...i)=>n(J)&&n(J)(...i))},[o(Pe,{node:n(ue),"active-split-id":n(fe)},{code:l(()=>[o(q,{pane:"code",title:"代码编辑",icon:n(Q),"is-source":n(M)==="code","is-swap-target":n(F)==="code","swap-hint":n(V)("code"),"is-focused":n(K)==="code",onToggleFocus:e[1]||(e[1]=i=>n(z)("code"))},{actions:l(()=>[e[15]||(e[15]=a("span",{class:"ide-language-label"},"语言",-1)),o(d,{class:"ide-language-select",value:r.value,size:"small","auto-width":"",options:n(T),"aria-label":"编程语言",onChange:B},null,8,["value","options"]),o(m,{content:"重置为当前语言的初始代码模板？当前草稿会被清空。","confirm-btn":"重置",onConfirm:W},{default:l(()=>[o(c,{size:"small",variant:"text",title:"重置为初始代码模板"},{default:l(()=>[...e[14]||(e[14]=[C("重置",-1)])]),_:1})]),_:1})]),default:l(()=>[a("div",an,[a("div",{ref_key:"editorContainerRef",ref:b,class:"ide-editor"},null,512),g.value?(w(),k("div",on,[o(u,{text:"加载代码编辑器...",indicator:"",size:"24px"})])):ee("",!0)])]),_:1},8,["icon","is-source","is-swap-target","swap-hint","is-focused"])]),run:l(()=>[o(q,{pane:"run",title:"运行区域",icon:n(Oe),"is-source":n(M)==="run","is-swap-target":n(F)==="run","swap-hint":n(V)("run"),"is-focused":n(K)==="run",onToggleFocus:e[2]||(e[2]=i=>n(z)("run"))},{default:l(()=>[o(X,{"storage-key":te,language:r.value,"get-code":R},null,8,["language"])]),_:1},8,["icon","is-source","is-swap-target","swap-hint","is-focused"])]),_:1},8,["node","active-split-id"]),o(Le,{visible:n(pe),"active-edge":n(ce),"source-title":n(ge),ghost:n(le)},null,8,["visible","active-edge","source-title","ghost"])],40,tn)]))}}}),hn=Ee(ln,[["__scopeId","data-v-1b0fe128"]]);export{hn as default};
//# sourceMappingURL=OnlineIde-DHWxx-MF.js.map

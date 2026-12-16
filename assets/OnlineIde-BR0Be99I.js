import{d as be,u as ye,am as ke,bD as he,ap as X,ar as we,S as Se,_ as Ee}from"./index-bkzOL-tQ.js";import{u as Ie,a as Ce,_ as De,W as Pe,E as q,R as Q,b as Z}from"./WorkbenchSplit.vue_vue_type_style_index_0_lang-BYRI2FFf.js";import{l as Le,a as Te}from"./monaco-B06Q11Nx.js";import{a7 as ee,e as xe,a8 as Re,a9 as Ne,a4 as Be,B as We,i as ze,aa as Oe}from"./vendor-tdesign-DyPvUzGB.js";import{l as Ae,r as _,w as D,o as Ke,d as Me,I as n,a0 as h,k as o,U as l,W as s,E as P,n as w,R as S,$ as ne}from"./vendor-vue-dtKwQXmG.js";import"./vite-preload-ckwbz45p.js";import"./vendor-utils-C4X--Vfd.js";import"./vendor-oXaDvtGD.js";import"./vendor-hljs-BIAjdiif.js";import"./vendor-echarts-D2ENYhH0.js";import"./vendor-common-CbCCU_Op.js";const Fe="ide_workbench_layout_v1",Ve=["code","run"],Ue={code:"代码编辑",run:"运行区域"},oe=[{key:"default",label:"左右并排"},{key:"stack",label:"上下堆叠"}];oe.map(p=>p.key);function Ge(p){switch(p){case"default":return{kind:"split",id:"ide-main-row",dir:"row",ratio:.5,a:{kind:"pane",pane:"code"},b:{kind:"pane",pane:"run"}};case"stack":return{kind:"split",id:"ide-main-col",dir:"col",ratio:.55,a:{kind:"pane",pane:"code"},b:{kind:"pane",pane:"run"}};default:{const v=p;throw new Error(`Unknown IDE workbench preset: ${String(v)}`)}}}const He={key:0,class:"ide-mobile"},$e={class:"ide-mobile-code-tab"},Je={class:"ide-mobile-toolbar"},Ye={class:"ide-editor-wrap ide-mobile-editor-wrap"},je={key:0,class:"ide-editor-loading"},Xe={class:"ide-mobile-run-tab"},qe={key:1,class:"ide-page"},Qe={class:"ide-topbar"},Ze={class:"ide-topbar-main"},en={class:"ide-brand-mark","aria-hidden":"true"},nn={class:"ide-topbar-right"},tn={class:"ide-layout-control"},an=["data-ide-layout"],on={class:"ide-editor-wrap"},sn={key:0,class:"ide-editor-loading"},te="ide_selected_language_v1",rn="ide_code_draft_v1:",ae="ide",L="code",ln="run",dn=Ae({__name:"OnlineIde",setup(p){const{isMobile:v}=be(),{globalProperties:se}=ye(),{fontSize:T}=Ie(),x=ke(),r=_(he.Cpp),E=_(L),g=_(!0),b=_(null);let a=null,y=0;D(T,t=>{a==null||a.updateOptions({fontSize:t}),w(()=>a==null?void 0:a.layout())});function k(t){return we(t)||"text"}function R(t){return`${rn}${String(t)}`}function I(t){switch(k(t)){case"cpp":return`#include <iostream>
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
`}}function ie(t){try{const e=localStorage.getItem(R(t));return e!==null?e:I(t)}catch{return I(t)}}function C(t,e){try{localStorage.setItem(R(t),e)}catch(d){console.warn("Failed to save IDE draft:",d)}}function N(){return(a==null?void 0:a.getValue())??""}function B(){y+=1,a&&(a.dispose(),a=null)}async function re(){B();const t=y;if(!b.value)return;g.value=!0;const d=r.value;try{const c=await Le(k(d));if(t!==y||d!==r.value)return;const m=b.value;if(!m)return;const u=c.editor.create(m,{value:ie(d),language:k(d),minimap:{enabled:!1},colorDecorators:!0,theme:"vs-dark",automaticLayout:!0,fontSize:T.value,tabSize:4,scrollBeyondLastLine:!1,autoIndent:"keep",padding:{top:10,bottom:10}});a=u,u.onDidChangeModelContent(()=>{u===a&&C(d,u.getValue())}),g.value=!1}catch(c){console.error("Failed to load Monaco editor for IDE:",c),g.value=!1}}function f(){w(()=>{re()})}async function W(t){const e=typeof t=="number"?t:Number(t);if(!(!X(e)||e===r.value)){a&&C(r.value,a.getValue()),r.value=e;try{localStorage.setItem(te,String(e))}catch{}await Te(k(r.value)),f()}}function z(){const t=r.value,e=I(t);C(t,e),a&&a.setValue(e),Se(se,"已重置为初始模板")}const le=oe.map(t=>({key:t.key,label:t.label,build:()=>Ge(t.key)})),O=_(null),{layoutName:A,focusPane:K,ghost:de,presetOptions:ue,displayedLayout:ce,dragSourcePane:M,swapTargetPane:F,snapActiveEdge:pe,dragMoved:ge,dragSourceTitle:fe,activeSplitId:me,swapHint:V,onPresetChange:_e,toggleFocus:U,pointerDown:G,pointerMove:H,pointerUp:$,pointerCancel:J,keyDown:Y}=Ce({storageKey:Fe,paneIds:Ve,presets:le,titles:Ue,workspaceRef:O,onStructureChange:f,onResize:()=>{w(()=>{a==null||a.layout()})}});return D(E,t=>{t===L&&w(()=>{a?a.layout():f()})}),D(v,()=>{f()}),Ke(()=>{try{const t=localStorage.getItem(te),e=t===null?NaN:Number(t);X(e)&&(r.value=e)}catch{}f()}),Me(()=>{B(),y+=1}),(t,e)=>{const d=xe,c=We,m=Be,u=ze,j=Ne,ve=Re;return n(v)?(S(),h("div",He,[o(ve,{modelValue:E.value,"onUpdate:modelValue":e[0]||(e[0]=i=>E.value=i),class:"ide-mobile-tabs"},{default:l(()=>[o(j,{value:L,label:"代码","destroy-on-hide":!1},{default:l(()=>[s("div",$e,[s("div",Je,[e[9]||(e[9]=s("span",{class:"ide-language-label"},"语言",-1)),o(d,{class:"ide-language-select",value:r.value,size:"small","auto-width":"",options:n(x),"aria-label":"编程语言",onChange:W},null,8,["value","options"]),o(q),o(m,{content:"重置为当前语言的初始代码模板？当前草稿会被清空。","confirm-btn":"重置",onConfirm:z},{default:l(()=>[o(c,{size:"small",variant:"text",theme:"danger"},{default:l(()=>[...e[8]||(e[8]=[P("重置代码",-1)])]),_:1})]),_:1})]),s("div",Ye,[s("div",{ref_key:"editorContainerRef",ref:b,class:"ide-editor"},null,512),g.value?(S(),h("div",je,[o(u,{text:"加载代码编辑器...",indicator:"",size:"24px"})])):ne("",!0)])])]),_:1}),o(j,{value:ln,label:"运行","destroy-on-hide":!1},{default:l(()=>[s("div",Xe,[o(Q,{"storage-key":ae,language:r.value,"get-code":N},null,8,["language"])])]),_:1})]),_:1},8,["modelValue"])])):(S(),h("div",qe,[s("header",Qe,[s("div",Ze,[s("span",en,[o(n(ee),{size:"17px"})]),e[10]||(e[10]=s("h1",{class:"ide-title"},"在线编程",-1)),e[11]||(e[11]=s("span",{class:"ide-subtitle"},"写代码、跑样例，草稿与记录只留在当前浏览器",-1))]),s("div",nn,[e[13]||(e[13]=s("span",{class:"ide-saved"},[s("span",{class:"ide-saved-dot","aria-hidden":"true"}),P("草稿自动保存")],-1)),s("span",tn,[e[12]||(e[12]=s("span",{class:"ide-layout-label"},"布局",-1)),o(d,{class:"ide-layout-select",size:"small","auto-width":"",value:n(A),options:n(ue),"aria-label":"预设布局",onChange:n(_e)},null,8,["value","options","onChange"])])])]),s("div",{ref_key:"workspaceRef",ref:O,class:"ide-workspace","data-ide-layout":n(A),onPointerdown:e[3]||(e[3]=(...i)=>n(G)&&n(G)(...i)),onPointermove:e[4]||(e[4]=(...i)=>n(H)&&n(H)(...i)),onPointerup:e[5]||(e[5]=(...i)=>n($)&&n($)(...i)),onPointercancel:e[6]||(e[6]=(...i)=>n(J)&&n(J)(...i)),onKeydown:e[7]||(e[7]=(...i)=>n(Y)&&n(Y)(...i))},[o(De,{node:n(ce),"active-split-id":n(me)},{code:l(()=>[o(Z,{pane:"code",title:"代码编辑",icon:n(ee),"is-source":n(M)==="code","is-swap-target":n(F)==="code","swap-hint":n(V)("code"),"is-focused":n(K)==="code",onToggleFocus:e[1]||(e[1]=i=>n(U)("code"))},{actions:l(()=>[e[15]||(e[15]=s("span",{class:"ide-language-label"},"语言",-1)),o(d,{class:"ide-language-select",value:r.value,size:"small","auto-width":"",options:n(x),"aria-label":"编程语言",onChange:W},null,8,["value","options"]),o(q),o(m,{content:"重置为当前语言的初始代码模板？当前草稿会被清空。","confirm-btn":"重置",onConfirm:z},{default:l(()=>[o(c,{size:"small",variant:"text",title:"重置为初始代码模板"},{default:l(()=>[...e[14]||(e[14]=[P("重置",-1)])]),_:1})]),_:1})]),default:l(()=>[s("div",on,[s("div",{ref_key:"editorContainerRef",ref:b,class:"ide-editor"},null,512),g.value?(S(),h("div",sn,[o(u,{text:"加载代码编辑器...",indicator:"",size:"24px"})])):ne("",!0)])]),_:1},8,["icon","is-source","is-swap-target","swap-hint","is-focused"])]),run:l(()=>[o(Z,{pane:"run",title:"运行区域",icon:n(Oe),"is-source":n(M)==="run","is-swap-target":n(F)==="run","swap-hint":n(V)("run"),"is-focused":n(K)==="run",onToggleFocus:e[2]||(e[2]=i=>n(U)("run"))},{default:l(()=>[o(Q,{"storage-key":ae,language:r.value,"get-code":N},null,8,["language"])]),_:1},8,["icon","is-source","is-swap-target","swap-hint","is-focused"])]),_:1},8,["node","active-split-id"]),o(Pe,{visible:n(ge),"active-edge":n(pe),"source-title":n(fe),ghost:n(de)},null,8,["visible","active-edge","source-title","ghost"])],40,an)]))}}}),hn=Ee(dn,[["__scopeId","data-v-7fb1bc3f"]]);export{hn as default};
//# sourceMappingURL=OnlineIde-BR0Be99I.js.map

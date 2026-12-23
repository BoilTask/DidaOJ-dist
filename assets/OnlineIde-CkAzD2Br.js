import{d as ve,u as be,am as me,an as M,ao as Z,ap as fe,S as ke,_ as _e}from"./index-Dj6ZM4Z8.js";import{u as Be,a as ye,M as he,E as Se,G as Ce,b as ee,W as De,c as Re}from"./WorkbenchPane-B4_tb4oz.js";import{l as Le,a as xe}from"./monaco-B06Q11Nx.js";import{N as ae,e as Ee,B as Ie,Q as we,i as Ve,U as Ae}from"./vendor-tdesign-C3Och3Oz.js";import{l as ze,r as c,c as ne,w as x,o as Te,e as Me,I as t,a0 as E,k as s,U as g,W as i,E as O,n as I,R as f,S as te,$ as w,a2 as Oe}from"./vendor-vue-De6ehg6E.js";import"./vite-preload-ckwbz45p.js";import"./vendor-utils-ITWXfR41.js";import"./vendor-DZyCo5tP.js";import"./vendor-hljs-Dm5Qqfa2.js";import"./vendor-echarts-Cf60K4m7.js";import"./vendor-common-CbCCU_Op.js";const Ne={key:0,class:"ide-mobile"},Pe={class:"ide-mobile-code-tab"},Fe={class:"ide-mobile-toolbar"},Ue={class:"ide-editor-wrap ide-mobile-editor-wrap"},Ge={key:0,class:"ide-editor-loading"},He={key:1,class:"ide-page"},We={class:"ide-topbar"},$e={class:"ide-topbar-main"},je={class:"ide-brand-mark","aria-hidden":"true"},Ke={class:"ide-workspace"},qe=["disabled"],Je={class:"ide-editor-wrap"},Ye={key:0,class:"ide-editor-loading"},oe="ide_selected_language_v1",Qe="ide_code_draft_v1:",ie="ide",se="code",Xe=ze({__name:"OnlineIde",setup(Ze){const{isMobile:V}=ve(),{globalProperties:le}=be(),{fontSize:N}=Be(),P=me(),l=c(M.Cpp),k=c(se),_=c(!0),C=c(null);let n=null,D=0;const v=c(!1),u=c(!1),F=c(null),r=c(null),b=ne(()=>v.value&&l.value===M.Cpp),B=ne(()=>V.value?F.value:r.value),{breakpoints:U,attach:re,detach:ue,removeAllBreakpoints:y,setPausedLine:G,toggleBreakpointEnabled:H,removeBreakpoint:W,jumpToLine:$,toggleBreakpointAtCursor:de,setVerified:j,updateBreakpointOptions:K}=ye({canDebug:()=>b.value,evaluateHover:a=>{var e;return((e=B.value)==null?void 0:e.evaluateForHover(a))??Promise.reject(new Error("调试尚未就绪"))},canHoverEvaluate:()=>{var a;return((a=B.value)==null?void 0:a.phase)==="paused"},getInlineHints:()=>{var a;return(a=B.value)==null?void 0:a.inlineValueHints}});x(N,a=>{n==null||n.updateOptions({fontSize:a}),I(()=>n==null?void 0:n.layout())});function R(a){return fe(a)||"text"}function q(a){return`${Qe}${String(a)}`}function A(a){switch(R(a)){case"cpp":return`#include <iostream>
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
`}}function ce(a){try{const e=localStorage.getItem(q(a));return e!==null?e:A(a)}catch{return A(a)}}function z(a,e){try{localStorage.setItem(q(a),e)}catch(o){console.warn("Failed to save IDE draft:",o)}}function L(){return(n==null?void 0:n.getValue())??""}function J(){D+=1,ue(),n&&(n.dispose(),n=null)}async function ge(){J();const a=D;if(!C.value)return;_.value=!0;const o=l.value;try{const p=await Le(R(o));if(a!==D||o!==l.value)return;const S=C.value;if(!S)return;const d=p.editor.create(S,{value:ce(o),language:R(o),minimap:{enabled:!1},colorDecorators:!0,theme:"vs-dark",automaticLayout:!0,fontSize:N.value,tabSize:4,scrollBeyondLastLine:!1,autoIndent:"keep",padding:{top:10,bottom:10},glyphMargin:o===M.Cpp,lineNumbersMinChars:3,lineDecorationsWidth:8,readOnly:u.value});n=d,d.onDidChangeModelContent(()=>{d===n&&z(o,d.getValue())}),re(d,p),_.value=!1}catch(p){console.error("Failed to load Monaco editor for IDE:",p),_.value=!1}}function Y(a){u.value=a,n==null||n.updateOptions({readOnly:a}),a||T(null)}function T(a){G(a),a!==null&&(n==null||n.revealLineInCenter(a))}async function pe(){var a;try{const e=await Ce();v.value=(e==null?void 0:e.code)===0&&((a=e==null?void 0:e.data)==null?void 0:a.enabled)===!0}catch(e){console.warn("Failed to load debug service status:",e),v.value=!1}}function h(){I(()=>{ge()})}async function Q(a){var o;const e=typeof a=="number"?a:Number(a);if(!(!Z(e)||e===l.value)){u.value&&((o=B.value)==null||o.stopSession()),y(),n&&z(l.value,n.getValue()),l.value=e;try{localStorage.setItem(oe,String(e))}catch{}await xe(R(l.value)),h()}}function X(){var o;u.value&&((o=B.value)==null||o.stopSession()),y();const a=l.value,e=A(a);z(a,e),n&&n.setValue(e),ke(le,"已重置为初始模板")}return x(k,a=>{a===se&&I(()=>{n?n.layout():h()})}),x(b,a=>{a||(y(),G(null),k.value==="debug"&&(k.value="input")),I(()=>{n==null||n.updateOptions({glyphMargin:a})})}),x(V,()=>{h()}),Te(()=>{try{const a=localStorage.getItem(oe),e=a===null?NaN:Number(a);Z(e)&&(l.value=e)}catch{}pe(),h()}),Me(()=>{J(),D+=1}),(a,e)=>{const o=Ee,p=Ie,S=we,d=Ve;return t(V)?(f(),E("div",Ne,[s(he,{ref_key:"mobileExecRef",ref:F,modelValue:k.value,"onUpdate:modelValue":e[0]||(e[0]=m=>k.value=m),"storage-key":ie,language:l.value,"get-run-code":L,"get-debug-code":L,"debug-service-enabled":v.value,"debug-available":b.value,breakpoints:t(U),onDebugActiveChange:Y,onPauseLine:T,onToggleBreakpointEnabled:t(H),onRemoveBreakpoint:t(W),onRemoveAllBreakpoints:t(y),onRevealLine:t($),onBreakpointsVerified:t(j),onUpdateBreakpoint:t(K)},{code:g(()=>[i("div",Pe,[i("div",Fe,[e[7]||(e[7]=i("span",{class:"ide-language-label"},"语言",-1)),s(o,{class:"ide-language-select",value:l.value,size:"small","auto-width":"",options:t(P),"aria-label":"编程语言",disabled:u.value,onChange:Q},null,8,["value","options","disabled"]),s(ee),b.value?(f(),te(p,{key:0,size:"small",variant:"outline",title:"在当前行添加或移除断点（F9）",disabled:u.value,onClick:t(de)},{default:g(()=>[...e[5]||(e[5]=[O(" 断点 ",-1)])]),_:1},8,["disabled","onClick"])):w("",!0),s(S,{content:"重置为当前语言的初始代码模板？当前草稿会被清空。","confirm-btn":"重置",onConfirm:X},{default:g(()=>[s(p,{size:"small",variant:"text",theme:"danger",disabled:u.value},{default:g(()=>[...e[6]||(e[6]=[O("重置代码",-1)])]),_:1},8,["disabled"])]),_:1})]),i("div",Ue,[i("div",{ref_key:"editorContainerRef",ref:C,class:"ide-editor"},null,512),_.value?(f(),E("div",Ge,[s(d,{text:"加载代码编辑器...",indicator:"",size:"24px"})])):w("",!0)])])]),_:1},8,["modelValue","language","debug-service-enabled","debug-available","breakpoints","onToggleBreakpointEnabled","onRemoveBreakpoint","onRemoveAllBreakpoints","onRevealLine","onBreakpointsVerified","onUpdateBreakpoint"])])):(f(),E("div",He,[i("header",We,[i("div",$e,[i("span",je,[s(t(ae),{size:"17px"})]),e[8]||(e[8]=i("h1",{class:"ide-title"},"在线编程",-1)),e[9]||(e[9]=i("span",{class:"ide-subtitle"},"写代码、跑样例，草稿与记录只留在当前浏览器",-1))]),e[10]||(e[10]=i("div",{class:"ide-topbar-right"},[i("span",{class:"ide-saved"},[i("span",{class:"ide-saved-dot","aria-hidden":"true"}),O("草稿自动保存")])],-1))]),i("div",Ke,[s(Se,{ref_key:"executionRef",ref:r,variant:"ide","storage-key":ie,language:l.value,"get-run-code":L,"get-debug-code":L,"debug-service-enabled":v.value,"debug-available":b.value,breakpoints:t(U),onDebugActiveChange:Y,onPauseLine:T,onToggleBreakpointEnabled:t(H),onRemoveBreakpoint:t(W),onRemoveAllBreakpoints:t(y),onRevealLine:t($),onBreakpointsVerified:t(j),onUpdateBreakpoint:t(K),onStructureChange:h},{code:g(()=>[s(De,{embedded:"",pane:"code",title:"代码编辑",icon:t(ae),class:Oe({"is-debugging":u.value})},{actions:g(()=>[r.value?(f(),te(Re,{key:0,class:"dida-code-run-actions","run-is-running":r.value.runIsRunning,"debug-service-enabled":v.value,"debug-available":b.value,"debug-is-active":r.value.debugActive,"debug-is-paused":r.value.debugPaused,"debug-stop-requested":r.value.debugStopRequested,onRun:e[1]||(e[1]=m=>r.value.run()),onDebug:e[2]||(e[2]=m=>r.value.startDebug()),onResume:e[3]||(e[3]=m=>r.value.resume(m)),onStopDebug:e[4]||(e[4]=m=>r.value.stopDebug())},null,8,["run-is-running","debug-service-enabled","debug-available","debug-is-active","debug-is-paused","debug-stop-requested"])):w("",!0),s(o,{class:"ide-language-select",value:l.value,size:"small","auto-width":"",options:t(P),"aria-label":"编程语言",disabled:u.value,onChange:Q},null,8,["value","options","disabled"]),s(ee),s(S,{content:"重置为当前语言的初始代码模板？当前草稿会被清空。","confirm-btn":"重置",onConfirm:X},{default:g(()=>[i("button",{type:"button",class:"dida-code-reset-btn",title:"重置为初始代码模板","aria-label":"重置",disabled:u.value},[s(t(Ae),{size:"15px","aria-hidden":"true"})],8,qe)]),_:1})]),default:g(()=>[i("div",Je,[i("div",{ref_key:"editorContainerRef",ref:C,class:"ide-editor"},null,512),_.value?(f(),E("div",Ye,[s(d,{text:"加载代码编辑器...",indicator:"",size:"24px"})])):w("",!0)])]),_:1},8,["icon","class"])]),_:1},8,["language","debug-service-enabled","debug-available","breakpoints","onToggleBreakpointEnabled","onRemoveBreakpoint","onRemoveAllBreakpoints","onRevealLine","onBreakpointsVerified","onUpdateBreakpoint"])])]))}}}),ca=_e(Xe,[["__scopeId","data-v-61d135a7"]]);export{ca as default};
//# sourceMappingURL=OnlineIde-CkAzD2Br.js.map

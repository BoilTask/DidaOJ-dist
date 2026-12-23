import{d as ve,u as be,am as fe,an as O,ao as Z,ap as me,S as ke,_ as _e}from"./index-CHVPwnTF.js";import{u as Be,a as ye,M as Se,E as he,G as De,b as ee,W as Ce,c as Re}from"./WorkbenchPane-kEdu2avz.js";import{l as Le,a as xe}from"./monaco-B06Q11Nx.js";import{N as ne,e as Ee,B as Ie,Q as we,i as Ve}from"./vendor-tdesign-BCfp7RXv.js";import{l as Ae,r as p,c as ae,w as x,o as Te,e as ze,I as t,a0 as E,k as s,U as d,W as i,E as I,n as w,R as m,S as te,$ as V}from"./vendor-vue-De6ehg6E.js";import"./vite-preload-ckwbz45p.js";import"./vendor-utils-DTs0-fzP.js";import"./vendor-Bbnr9bXq.js";import"./vendor-hljs-x2biGwKp.js";import"./vendor-echarts-DzeQTsBk.js";import"./vendor-common-CbCCU_Op.js";const Me={key:0,class:"ide-mobile"},Oe={class:"ide-mobile-code-tab"},Ne={class:"ide-mobile-toolbar"},Pe={class:"ide-editor-wrap ide-mobile-editor-wrap"},Fe={key:0,class:"ide-editor-loading"},Ue={key:1,class:"ide-page"},Ge={class:"ide-topbar"},He={class:"ide-topbar-main"},We={class:"ide-brand-mark","aria-hidden":"true"},$e={class:"ide-workspace"},je={class:"ide-editor-wrap"},Ke={key:0,class:"ide-editor-loading"},oe="ide_selected_language_v1",qe="ide_code_draft_v1:",ie="ide",se="code",Je=Ae({__name:"OnlineIde",setup(Ye){const{isMobile:A}=ve(),{globalProperties:le}=be(),{fontSize:N}=Be(),P=fe(),l=p(O.Cpp),k=p(se),_=p(!0),D=p(null);let a=null,C=0;const v=p(!1),u=p(!1),F=p(null),r=p(null),b=ae(()=>v.value&&l.value===O.Cpp),B=ae(()=>A.value?F.value:r.value),{breakpoints:U,attach:re,detach:ue,removeAllBreakpoints:y,setPausedLine:G,toggleBreakpointEnabled:H,removeBreakpoint:W,jumpToLine:$,toggleBreakpointAtCursor:de,setVerified:j,updateBreakpointOptions:K}=ye({canDebug:()=>b.value,evaluateHover:n=>{var e;return((e=B.value)==null?void 0:e.evaluateForHover(n))??Promise.reject(new Error("调试尚未就绪"))},canHoverEvaluate:()=>{var n;return((n=B.value)==null?void 0:n.phase)==="paused"},getInlineHints:()=>{var n;return(n=B.value)==null?void 0:n.inlineValueHints}});x(N,n=>{a==null||a.updateOptions({fontSize:n}),w(()=>a==null?void 0:a.layout())});function R(n){return me(n)||"text"}function q(n){return`${qe}${String(n)}`}function T(n){switch(R(n)){case"cpp":return`#include <iostream>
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
`}}function ce(n){try{const e=localStorage.getItem(q(n));return e!==null?e:T(n)}catch{return T(n)}}function z(n,e){try{localStorage.setItem(q(n),e)}catch(o){console.warn("Failed to save IDE draft:",o)}}function L(){return(a==null?void 0:a.getValue())??""}function J(){C+=1,ue(),a&&(a.dispose(),a=null)}async function ge(){J();const n=C;if(!D.value)return;_.value=!0;const o=l.value;try{const c=await Le(R(o));if(n!==C||o!==l.value)return;const h=D.value;if(!h)return;const g=c.editor.create(h,{value:ce(o),language:R(o),minimap:{enabled:!1},colorDecorators:!0,theme:"vs-dark",automaticLayout:!0,fontSize:N.value,tabSize:4,scrollBeyondLastLine:!1,autoIndent:"keep",padding:{top:10,bottom:10},glyphMargin:o===O.Cpp,lineNumbersMinChars:3,lineDecorationsWidth:8,readOnly:u.value});a=g,g.onDidChangeModelContent(()=>{g===a&&z(o,g.getValue())}),re(g,c),_.value=!1}catch(c){console.error("Failed to load Monaco editor for IDE:",c),_.value=!1}}function Y(n){u.value=n,a==null||a.updateOptions({readOnly:n}),n||M(null)}function M(n){G(n),n!==null&&(a==null||a.revealLineInCenter(n))}async function pe(){var n;try{const e=await De();v.value=(e==null?void 0:e.code)===0&&((n=e==null?void 0:e.data)==null?void 0:n.enabled)===!0}catch(e){console.warn("Failed to load debug service status:",e),v.value=!1}}function S(){w(()=>{ge()})}async function Q(n){var o;const e=typeof n=="number"?n:Number(n);if(!(!Z(e)||e===l.value)){u.value&&((o=B.value)==null||o.stopSession()),y(),a&&z(l.value,a.getValue()),l.value=e;try{localStorage.setItem(oe,String(e))}catch{}await xe(R(l.value)),S()}}function X(){var o;u.value&&((o=B.value)==null||o.stopSession()),y();const n=l.value,e=T(n);z(n,e),a&&a.setValue(e),ke(le,"已重置为初始模板")}return x(k,n=>{n===se&&w(()=>{a?a.layout():S()})}),x(b,n=>{n||(y(),G(null),k.value==="debug"&&(k.value="input")),w(()=>{a==null||a.updateOptions({glyphMargin:n})})}),x(A,()=>{S()}),Te(()=>{try{const n=localStorage.getItem(oe),e=n===null?NaN:Number(n);Z(e)&&(l.value=e)}catch{}pe(),S()}),ze(()=>{J(),C+=1}),(n,e)=>{const o=Ee,c=Ie,h=we,g=Ve;return t(A)?(m(),E("div",Me,[s(Se,{ref_key:"mobileExecRef",ref:F,modelValue:k.value,"onUpdate:modelValue":e[0]||(e[0]=f=>k.value=f),"storage-key":ie,language:l.value,"get-run-code":L,"get-debug-code":L,"debug-service-enabled":v.value,"debug-available":b.value,breakpoints:t(U),onDebugActiveChange:Y,onPauseLine:M,onToggleBreakpointEnabled:t(H),onRemoveBreakpoint:t(W),onRemoveAllBreakpoints:t(y),onRevealLine:t($),onBreakpointsVerified:t(j),onUpdateBreakpoint:t(K)},{code:d(()=>[i("div",Oe,[i("div",Ne,[e[7]||(e[7]=i("span",{class:"ide-language-label"},"语言",-1)),s(o,{class:"ide-language-select",value:l.value,size:"small","auto-width":"",options:t(P),"aria-label":"编程语言",disabled:u.value,onChange:Q},null,8,["value","options","disabled"]),s(ee),b.value?(m(),te(c,{key:0,size:"small",variant:"outline",title:"在当前行添加或移除断点（F9）",disabled:u.value,onClick:t(de)},{default:d(()=>[...e[5]||(e[5]=[I(" 断点 ",-1)])]),_:1},8,["disabled","onClick"])):V("",!0),s(h,{content:"重置为当前语言的初始代码模板？当前草稿会被清空。","confirm-btn":"重置",onConfirm:X},{default:d(()=>[s(c,{size:"small",variant:"text",theme:"danger",disabled:u.value},{default:d(()=>[...e[6]||(e[6]=[I("重置代码",-1)])]),_:1},8,["disabled"])]),_:1})]),i("div",Pe,[i("div",{ref_key:"editorContainerRef",ref:D,class:"ide-editor"},null,512),_.value?(m(),E("div",Fe,[s(g,{text:"加载代码编辑器...",indicator:"",size:"24px"})])):V("",!0)])])]),_:1},8,["modelValue","language","debug-service-enabled","debug-available","breakpoints","onToggleBreakpointEnabled","onRemoveBreakpoint","onRemoveAllBreakpoints","onRevealLine","onBreakpointsVerified","onUpdateBreakpoint"])])):(m(),E("div",Ue,[i("header",Ge,[i("div",He,[i("span",We,[s(t(ne),{size:"17px"})]),e[8]||(e[8]=i("h1",{class:"ide-title"},"在线编程",-1)),e[9]||(e[9]=i("span",{class:"ide-subtitle"},"写代码、跑样例，草稿与记录只留在当前浏览器",-1))]),e[10]||(e[10]=i("div",{class:"ide-topbar-right"},[i("span",{class:"ide-saved"},[i("span",{class:"ide-saved-dot","aria-hidden":"true"}),I("草稿自动保存")])],-1))]),i("div",$e,[s(he,{ref_key:"executionRef",ref:r,variant:"ide","storage-key":ie,language:l.value,"get-run-code":L,"get-debug-code":L,"debug-service-enabled":v.value,"debug-available":b.value,breakpoints:t(U),onDebugActiveChange:Y,onPauseLine:M,onToggleBreakpointEnabled:t(H),onRemoveBreakpoint:t(W),onRemoveAllBreakpoints:t(y),onRevealLine:t($),onBreakpointsVerified:t(j),onUpdateBreakpoint:t(K),onStructureChange:S},{code:d(()=>[s(Ce,{embedded:"",pane:"code",title:"代码编辑",icon:t(ne)},{actions:d(()=>[r.value?(m(),te(Re,{key:0,class:"dida-code-run-actions","run-is-running":r.value.runIsRunning,"debug-service-enabled":v.value,"debug-available":b.value,"debug-is-active":r.value.debugActive,"debug-is-paused":r.value.debugPaused,"debug-stop-requested":r.value.debugStopRequested,onRun:e[1]||(e[1]=f=>r.value.run()),onDebug:e[2]||(e[2]=f=>r.value.startDebug()),onResume:e[3]||(e[3]=f=>r.value.resume(f)),onStopDebug:e[4]||(e[4]=f=>r.value.stopDebug())},null,8,["run-is-running","debug-service-enabled","debug-available","debug-is-active","debug-is-paused","debug-stop-requested"])):V("",!0),s(o,{class:"ide-language-select",value:l.value,size:"small","auto-width":"",options:t(P),"aria-label":"编程语言",disabled:u.value,onChange:Q},null,8,["value","options","disabled"]),s(ee),s(h,{content:"重置为当前语言的初始代码模板？当前草稿会被清空。","confirm-btn":"重置",onConfirm:X},{default:d(()=>[s(c,{size:"small",variant:"text",title:"重置为初始代码模板",disabled:u.value},{default:d(()=>[...e[11]||(e[11]=[I("重置",-1)])]),_:1},8,["disabled"])]),_:1})]),default:d(()=>[i("div",je,[i("div",{ref_key:"editorContainerRef",ref:D,class:"ide-editor"},null,512),_.value?(m(),E("div",Ke,[s(g,{text:"加载代码编辑器...",indicator:"",size:"24px"})])):V("",!0)])]),_:1},8,["icon"])]),_:1},8,["language","debug-service-enabled","debug-available","breakpoints","onToggleBreakpointEnabled","onRemoveBreakpoint","onRemoveAllBreakpoints","onRevealLine","onBreakpointsVerified","onUpdateBreakpoint"])])]))}}}),un=_e(Je,[["__scopeId","data-v-d47d638f"]]);export{un as default};
//# sourceMappingURL=OnlineIde-DhMeGiDN.js.map

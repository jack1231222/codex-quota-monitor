"use strict";
const root="https://api.github.com/repos/jack1231222/codex-quota-monitor/releases";
const publicReleases="https://github.com/jack1231222/codex-quota-monitor/releases/tag/";
const id=name=>document.getElementById(name);
const refresh=id("refresh");
const n=new Intl.NumberFormat("en-US");
const date=new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeZone:"UTC"});
let previous=false;
async function read(url) {
  const response=await fetch(url,{cache:"no-store",headers:{Accept:"application/vnd.github+json"},signal:AbortSignal.timeout(10000)});
  if(!response.ok) throw new Error("GitHub: "+response.status);
  return response;
}
async function releases() {
  const all=new Map();
  for(let page=1;page<=20;page++){
    const res=await read(root+"?per_page=100&page="+page);
    const list=await res.json();
    if(!Array.isArray(list)) throw new Error("Invalid response");
    for(const r of list) if(r && r.draft===false && typeof r.tag_name==="string") all.set(r.tag_name,r);
    if(list.length<100 && !/rel="next"/.test(res.headers.get("Link")||"")) return [...all.values()];
  }
  throw new Error("Pagination limit");
}
function count(r) {
  if(!Array.isArray(r.assets)) throw new Error("Missing assets");
  const dmgs=r.assets.filter(a=>a.state==="uploaded" && /\.dmg$/i.test(a.name));
  if(!dmgs.every(a=>Number.isSafeInteger(a.download_count) && a.download_count>=0)) throw new Error("Invalid count");
  return dmgs.length ? dmgs.reduce((sum,a)=>sum+a.download_count,0) : null;
}
async function load(){
  refresh.disabled=true;
  id("status").textContent="Loading from GitHub…";
  id("error").hidden=true;
  try {
    const [all,latest]=await Promise.all([releases(),read(root+"/latest").then(res=>res.json())]);
    const rows=all.map(r=>({r,downloads:count(r)})).filter(row=>row.downloads!==null);
    const stable=rows.find(row=>row.r.tag_name===latest.tag_name && !row.r.prerelease);
    const result=document.createDocumentFragment();
    for(const {r,downloads} of rows){
      const tr=document.createElement("tr");
      const a=document.createElement("a");
      a.href=publicReleases+encodeURIComponent(r.tag_name);
      a.textContent=r.tag_name;
      tr.insertCell().append(a);
      tr.insertCell().textContent=r.prerelease?"Beta":"Stable";
      const t=new Date(r.published_at);
      tr.insertCell().textContent=Number.isNaN(t.getTime())?"—":date.format(t);
      tr.insertCell().textContent=n.format(downloads);
      result.append(tr);
    }
    id("total").textContent=n.format(rows.reduce((sum,row)=>sum+row.downloads,0));
    id("stable-total").textContent=stable?n.format(stable.downloads):"—";
    id("stable-version").textContent=stable?stable.r.tag_name:"No stable DMG";
    id("rows").replaceChildren(result);
    id("breakdown").hidden=rows.length===0;
    id("status").textContent="Showing "+rows.length+" release"+(rows.length===1?"":"s")+" with a DMG.";
    previous=true;
  } catch {
    id("status").textContent="";
    id("error").textContent=previous?"Refresh failed. Showing the last successfully loaded counts.":"Counts are unavailable right now. Try again or use the download link above.";
    id("error").hidden=false;
  } finally {refresh.disabled=false;}
}
refresh.addEventListener("click",load);
load();

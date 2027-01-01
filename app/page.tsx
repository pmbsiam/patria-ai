"use client";
import { useState } from "react";
type Message={role:"user"|"assistant";content:string};
export default function Home(){
 const [messages,setMessages]=useState<Message[]>([]);
 const [prompt,setPrompt]=useState(""); const [busy,setBusy]=useState(false);
 const [mode,setMode]=useState("Chat"); const [error,setError]=useState("");
 async function send(){
  const q=prompt.trim(); if(!q||busy)return;
  setPrompt("");setError("");const next=[...messages,{role:"user" as const,content:q}];setMessages(next);setBusy(true);
  try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:next})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Request failed");setMessages([...next,{role:"assistant",content:d.message||"No response"}]);}
  catch(e){setError(e instanceof Error?e.message:"Could not connect");}
  finally{setBusy(false);}
 }
 return <main className="app"><aside className="sidebar"><div className="brand"><span className="brandmark">P</span><span>Patria <b>AI</b></span></div><button className="newchat" onClick={()=>{setMessages([]);setError("");}}>＋ New chat</button><div className="side-label">WORKSPACE</div><div className="side-item active">✧ Assistant</div><div className="side-item">▧ Library <small>Coming soon</small></div><div className="side-bottom"><div className="avatar">P</div><div><b>Patria Account</b><small>AI workspace</small></div><span className="dots">···</span></div></aside>
 <section className="main"><header><div className="mobilebrand">✦ Patria AI</div><div className="model">Gemma 4 E2B <span>⌄</span></div><button className="share" onClick={()=>navigator.clipboard?.writeText(location.href)}>↗ Share</button></header>
 <div className="conversation">{messages.length===0?<div className="welcome"><div className="spark">✳</div><h1>What can I help<br/><em>you create?</em></h1><p>Ask anything, explore ideas, or bring your next project to life.</p><div className="suggestions">{["Explain a complex idea simply","Write a professional email","Brainstorm creative ideas","Help me write code"].map(x=><button key={x} onClick={()=>setPrompt(x)}>{x}<span>↗</span></button>)}</div></div>:<div className="messages">{messages.map((m,i)=><article className={m.role} key={i}><div className="msgavatar">{m.role==="user"?"You":"✳"}</div><div className="msgbody"><b>{m.role==="user"?"You":"Patria AI"}</b><p>{m.content}</p></div></article>)}{busy&&<article className="assistant"><div className="msgavatar">✳</div><div className="msgbody"><b>Patria AI</b><p className="typing">Thinking…</p></div></article>}</div>}{error&&<div className="error">{error}</div>}</div>
 <div className="composer-wrap"><div className="tools">{["Chat","Image","Video"].map(x=><button className={mode===x?"tool selected":"tool"} onClick={()=>setMode(x)} key={x}>{x==="Chat"?"✧":x==="Image"?"▧":"▷"} {x}</button>)}</div><div className="composer"><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} placeholder={mode==="Chat"?"Message Patria AI…":mode==="Image"?"Describe the image you want to create…":"Describe the video you want to create…"} rows={2}/><div className="composer-foot"><span>Patria AI can make mistakes. Check important information.</span><button className="send" onClick={send} disabled={!prompt.trim()||busy}>↑</button></div></div></div><footer>Made with care by <b>Patria</b></footer></section></main>
}
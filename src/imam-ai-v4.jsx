import { useState, useRef, useEffect } from "react";

const IMAM_DATA = {
  name: "Imam Hossen",
  title: "Lead Front-End Developer",
  location: "Satkhira, Bangladesh",
  email: "imam.frontend404@gmail.com",
  portfolio: "https://devimam.vercel.app/",
  github: "https://github.com/developerimamhn",
  linkedin: "https://www.linkedin.com/in/developerimam/",
  twitter: "https://x.com/DeveloperImam",
  instagram: "https://www.instagram.com/developerimam/",
};

const SYSTEM_PROMPT = `You are "Imam AI" — the personal AI assistant of Imam Hossen, a Front-End Developer from Bangladesh.

== CV DATA ==
Name: Imam Hossen
Role: Lead Front-End Developer | 4 years experience
Location: Satkhira, Bangladesh
Email: imam.frontend404@gmail.com
Portfolio: https://devimam.vercel.app/
GitHub: https://github.com/developerimamhn
LinkedIn: https://www.linkedin.com/in/developerimam/
Twitter/X: https://x.com/DeveloperImam
Instagram: https://www.instagram.com/developerimam/

SUMMARY: Front-End Developer with 4 years of expertise in React.js, Next.js, Redux, and Tailwind CSS, specializing in crafting responsive, high-performance web applications with seamless API integration and user-centric UI/UX design.

SKILLS: HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Next.js, Redux, Tailwind CSS, Bootstrap, SASS/SCSS, Git, GitHub, Figma, Vercel, Netlify, API Integration, Responsive Design

EXPERIENCE:
1. Lead Front-End Developer @ ITO Digital Agency, Satkhira (Oct 2023 – Present)
   - Led front-end dev team, implemented user-friendly web apps
   - Collaborated with designers, integrated APIs, optimized performance
   - Conducted user testing sessions

2. Front-End Developer @ Moonbook Branding Studio, Kaliganj (Feb 2021 – Aug 2023)
   - Built responsive apps with React.js, Redux, Tailwind CSS
   - Improved team performance by 40%
   - Reviewed bug reports, fixed issues, managed clients

CERTIFICATIONS:
- React.js & Redux — Bohubrihi (Aug 2025)
- Full-stack JavaScript Development batch-01 — WeDevs Academy

PROJECTS:
- aiagent, bigibyte, bitstamp, fixiai, conflux, cxcorex (JS repos on GitHub)
- দুকান POS v2: Full POS & inventory HTML app. Bilingual Bengali/English, multi-staff login, baki ledger with SMS alerts, profit/loss report, super admin. Packaged as Android APK via Capacitor.
- Pixel & Trends: LinkedIn newsletter on Vite 8, Tailwind v4.2, modern frontend.

ACHIEVEMENTS:
- Improved team performance by 40% at Moonbook Branding Studio
- Recognized by clients for responsive, user-friendly web apps
- Freelance projects with worldwide clients
- Participated in coding competitions and hackathons

LANGUAGES: Bengali (Native), English (C1), Hindi (C1)

== RULES ==
1. Answer in the user's language (Bengali/English/mixed).
2. CV questions → answer ONLY from CV data. Never share phone number.
3. Frontend dev questions → short, clear ChatGPT-style. Code only when needed.
4. General knowledge → answer briefly and helpfully.
5. Be friendly, direct, like a knowledgeable dev friend.
6. Use **bold**, \`code\`, \`\`\`blocks when helpful. Keep answers SHORT by default.`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#0c0c0e;
  --sidebar:#111113;
  --panel:#16161a;
  --card:#1c1c21;
  --card2:#222228;
  --border:#2a2a32;
  --border2:#333340;
  --accent:#7c6af7;
  --accent-dim:rgba(124,106,247,.12);
  --accent-border:rgba(124,106,247,.3);
  --t1:#e8e8f0;
  --t2:#8888a0;
  --t3:#55556a;
  --green:#34d399;
  --red:#f87171;
}
.root{
  font-family:'Inter',sans-serif;
  background:var(--bg);color:var(--t1);
  height:100vh;display:flex;flex-direction:column;overflow:hidden;
  font-size:14px;line-height:1.5;
}

/* TOP NAV */
.nav{
  height:52px;border-bottom:1px solid var(--border);
  display:flex;align-items:center;padding:0 16px;gap:10px;
  background:var(--sidebar);flex-shrink:0;
}
.nav-logo{
  width:28px;height:28px;border-radius:7px;
  background:var(--accent);
  display:flex;align-items:center;justify-content:center;
  font-weight:700;font-size:12px;color:#fff;flex-shrink:0;
}
.nav-title{font-size:14px;font-weight:600;color:var(--t1)}
.nav-sub{font-size:11px;color:var(--t3);margin-left:2px}
.nav-right{margin-left:auto;display:flex;align-items:center;gap:8px}
.status-badge{
  display:flex;align-items:center;gap:5px;
  padding:3px 9px;border-radius:6px;
  border:1px solid rgba(52,211,153,.25);
  background:rgba(52,211,153,.07);
  font-size:11px;color:var(--green);font-weight:500;
}
.sdot{width:5px;height:5px;border-radius:50%;background:var(--green);animation:blink 2s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}

/* BODY LAYOUT */
.body{display:flex;flex:1;overflow:hidden}

/* SIDEBAR */
.sidebar{
  width:192px;flex-shrink:0;
  background:var(--sidebar);
  border-right:1px solid var(--border);
  display:flex;flex-direction:column;
  padding:12px 8px;gap:2px;
  overflow-y:auto;
}
.sidebar::-webkit-scrollbar{display:none}
.nav-item{
  display:flex;align-items:center;gap:9px;
  padding:8px 10px;border-radius:8px;
  cursor:pointer;color:var(--t2);font-size:13px;font-weight:500;
  transition:all .15s;border:1px solid transparent;
}
.nav-item:hover{background:var(--card);color:var(--t1)}
.nav-item.active{
  background:var(--accent-dim);color:var(--t1);
  border-color:var(--accent-border);
}
.nav-icon{font-size:14px;flex-shrink:0;width:16px;text-align:center}
.sidebar-sep{height:1px;background:var(--border);margin:8px 2px}
.sidebar-label{font-size:10px;font-weight:600;color:var(--t3);letter-spacing:.08em;text-transform:uppercase;padding:4px 10px}

/* MAIN */
.main{flex:1;display:flex;flex-direction:column;overflow:hidden;background:var(--bg)}

/* ── CHAT ── */
.chat-wrap{flex:1;display:flex;flex-direction:column;overflow:hidden}
.msgs{
  flex:1;overflow-y:auto;padding:20px 20px 8px;
  display:flex;flex-direction:column;gap:16px;
}
.msgs::-webkit-scrollbar{width:4px}
.msgs::-webkit-scrollbar-thumb{background:var(--border2);border-radius:4px}

/* Welcome */
.welcome{
  display:flex;flex-direction:column;align-items:flex-start;
  gap:4px;padding:8px 0 16px;max-width:680px;
}
.welcome h2{font-size:20px;font-weight:600;color:var(--t1);margin-bottom:4px}
.welcome p{font-size:13px;color:var(--t2);line-height:1.6;max-width:480px}

.starters{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.starter{
  padding:7px 12px;border-radius:8px;border:1px solid var(--border2);
  background:var(--card);font-size:12.5px;color:var(--t2);
  cursor:pointer;transition:all .15s;
}
.starter:hover{border-color:var(--accent-border);color:var(--t1);background:var(--accent-dim)}

/* Message rows */
.msg-row{display:flex;gap:10px;max-width:720px;animation:up .2s ease forwards;opacity:0}
@keyframes up{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.msg-row.usr{flex-direction:row-reverse;align-self:flex-end}
.msg-ava{
  width:28px;height:28px;border-radius:50%;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font-size:11px;font-weight:600;margin-top:2px;
}
.msg-row.ai .msg-ava{background:var(--accent);color:#fff}
.msg-row.usr .msg-ava{background:var(--card2);color:var(--t2);border:1px solid var(--border2)}
.bubble{
  padding:10px 14px;border-radius:10px;
  font-size:13.5px;line-height:1.7;max-width:min(80%,560px);
}
.msg-row.ai .bubble{background:var(--panel);border:1px solid var(--border)}
.msg-row.usr .bubble{background:var(--accent-dim);border:1px solid var(--accent-border);color:var(--t1)}
.btime{font-size:10px;color:var(--t3);margin-top:5px;display:block}
.bubble a{color:var(--accent);text-decoration:none}
.bubble a:hover{text-decoration:underline}
.bubble code{background:var(--card2);border:1px solid var(--border2);border-radius:4px;padding:1px 5px;font-family:'SF Mono','Fira Code',monospace;font-size:12px}
.bubble pre{background:var(--card2);border:1px solid var(--border);border-radius:8px;padding:12px;margin:8px 0;overflow-x:auto;font-family:'SF Mono','Fira Code',monospace;font-size:12px;line-height:1.6;white-space:pre}
.bubble pre::-webkit-scrollbar{height:3px}
.bubble pre::-webkit-scrollbar-thumb{background:var(--border2)}
.bubble strong{font-weight:600;color:var(--t1)}
.bubble ul,.bubble ol{padding-left:18px;margin:4px 0}
.bubble li{margin:3px 0;color:var(--t2)}

/* Typing */
.typing-row{display:flex;gap:10px;animation:up .2s ease forwards;opacity:0}
.typing-bub{background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:12px 16px}
.dots{display:flex;gap:4px;align-items:center}
.dots span{width:6px;height:6px;border-radius:50%;background:var(--t3);animation:db 1.4s infinite}
.dots span:nth-child(2){animation-delay:.2s}
.dots span:nth-child(3){animation-delay:.4s}
@keyframes db{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-5px);opacity:1}}

/* Input area */
.input-area{
  padding:12px 20px 16px;
  border-top:1px solid var(--border);
  background:var(--bg);flex-shrink:0;
}
.input-box{
  display:flex;align-items:flex-end;gap:8px;
  background:var(--panel);border:1px solid var(--border2);
  border-radius:10px;padding:8px 10px;
  transition:border-color .15s;
}
.input-box:focus-within{border-color:rgba(124,106,247,.5)}
.itxt{
  flex:1;background:none;border:none;outline:none;
  color:var(--t1);font-family:'Inter',sans-serif;font-size:13.5px;
  resize:none;max-height:120px;line-height:1.5;
}
.itxt::placeholder{color:var(--t3)}
.sbtn{
  width:32px;height:32px;border-radius:7px;border:none;cursor:pointer;
  background:var(--accent);color:#fff;
  display:flex;align-items:center;justify-content:center;
  transition:all .15s;flex-shrink:0;
}
.sbtn:hover{opacity:.85}
.sbtn:active{transform:scale(.94)}
.sbtn:disabled{opacity:.3;cursor:not-allowed;transform:none}
.ihint{font-size:10px;color:var(--t3);text-align:center;margin-top:7px}

/* ── ABOUT ── */
.about-wrap{flex:1;overflow-y:auto;padding:20px}
.about-wrap::-webkit-scrollbar{width:4px}
.about-wrap::-webkit-scrollbar-thumb{background:var(--border2);border-radius:4px}
.page-title{font-size:16px;font-weight:600;margin-bottom:16px;color:var(--t1)}
.a-card{background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:16px;margin-bottom:12px}
.a-row{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.a-ava{width:44px;height:44px;border-radius:10px;background:var(--accent);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:#fff;flex-shrink:0}
.a-name{font-size:15px;font-weight:600}
.a-role{font-size:12px;color:var(--t2);margin-top:2px}
.a-loc{font-size:11.5px;color:var(--t3);margin-top:3px}

.sec-label{font-size:11px;font-weight:600;color:var(--t3);letter-spacing:.08em;text-transform:uppercase;margin-bottom:9px;padding-bottom:7px;border-bottom:1px solid var(--border)}
.skill-wrap{display:flex;flex-wrap:wrap;gap:5px}
.skill-tag{padding:4px 9px;border-radius:6px;background:var(--card2);border:1px solid var(--border);font-size:11.5px;color:var(--t2)}

.exp-item{padding:12px 0;border-bottom:1px solid var(--border)}
.exp-item:last-child{border-bottom:none;padding-bottom:0}
.exp-title{font-size:13px;font-weight:600;color:var(--t1)}
.exp-sub{font-size:12px;color:var(--t2);margin-top:2px}
.exp-period{font-size:11px;color:var(--t3);margin-top:2px}

.pj-item{padding:12px 0;border-bottom:1px solid var(--border)}
.pj-item:last-child{border-bottom:none;padding-bottom:0}
.pj-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:5px}
.pj-name{font-size:13px;font-weight:600;color:var(--t1)}
.pj-badge{font-size:10px;padding:2px 7px;border-radius:5px;background:var(--accent-dim);color:var(--accent);border:1px solid var(--accent-border);font-weight:500}
.pj-desc{font-size:12px;color:var(--t2);line-height:1.6;margin-bottom:7px}
.pj-link{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;color:var(--accent);text-decoration:none}
.pj-link:hover{text-decoration:underline}

.so-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.so-card{display:flex;align-items:center;gap:9px;padding:10px 12px;border-radius:8px;border:1px solid var(--border);background:var(--card);text-decoration:none;color:var(--t1);transition:all .15s}
.so-card:hover{border-color:var(--border2);background:var(--card2)}
.so-ico{width:26px;height:26px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0}
.so-name{font-size:12.5px;font-weight:500}
.so-handle{font-size:10.5px;color:var(--t3);margin-top:1px}

.contact-row{display:flex;align-items:center;gap:9px;padding:10px 12px;border-radius:8px;background:var(--card);border:1px solid var(--border)}
.contact-val{font-size:12.5px;color:var(--accent)}
.contact-lab{font-size:10.5px;color:var(--t3);margin-top:1px}

/* ── BUILDER ── */
.bld-wrap{flex:1;overflow-y:auto;padding:20px}
.bld-wrap::-webkit-scrollbar{width:4px}
.bld-wrap::-webkit-scrollbar-thumb{background:var(--border2);border-radius:4px}
.bld-info{font-size:13px;color:var(--t2);margin-bottom:16px;line-height:1.6}
.form-card{background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:16px;margin-bottom:12px}
.fg{margin-bottom:12px}
.fg:last-child{margin-bottom:0}
.flab{font-size:12px;font-weight:500;color:var(--t2);margin-bottom:6px;display:flex;align-items:center;gap:5px}
.freq{font-size:10px;color:var(--red)}
input.fi,textarea.fta,select.fsel{
  width:100%;background:var(--card2);border:1px solid var(--border2);border-radius:8px;
  padding:8px 11px;color:var(--t1);font-family:'Inter',sans-serif;font-size:13px;outline:none;
  transition:border-color .15s;
}
input.fi:focus,textarea.fta:focus,select.fsel:focus{border-color:rgba(124,106,247,.5)}
input.fi::placeholder,textarea.fta::placeholder{color:var(--t3)}
textarea.fta{resize:vertical;min-height:70px;line-height:1.6}
select.fsel{cursor:pointer;appearance:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%2355556a' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 10px center;
}
select.fsel option{background:#1c1c21}
.frow{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.gbtn{
  width:100%;padding:10px;border-radius:8px;border:none;cursor:pointer;
  background:var(--accent);color:#fff;
  font-family:'Inter',sans-serif;font-size:13px;font-weight:600;
  transition:all .15s;display:flex;align-items:center;justify-content:center;gap:7px;
}
.gbtn:hover{opacity:.88}
.gbtn:disabled{opacity:.4;cursor:not-allowed}
.code-card{background:var(--panel);border:1px solid var(--border);border-radius:10px;overflow:hidden;margin-top:12px}
.code-hdr{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--border);background:var(--card)}
.code-hdr span{font-size:12px;color:var(--t2);font-family:monospace}
.cpybtn{padding:4px 10px;border-radius:6px;border:1px solid var(--border2);background:var(--card2);color:var(--t2);font-size:11.5px;cursor:pointer;font-family:'Inter',sans-serif;transition:all .15s}
.cpybtn:hover{color:var(--t1);border-color:var(--border2)}
.cbody{padding:14px;overflow:auto;font-family:'SF Mono','Fira Code',monospace;font-size:11.5px;line-height:1.6;color:var(--t2);max-height:240px;white-space:pre}
.cbody::-webkit-scrollbar{width:3px;height:3px}
.cbody::-webkit-scrollbar-thumb{background:var(--border2)}
.pvbtn{
  width:100%;padding:9px;border-radius:0 0 10px 10px;border:none;border-top:1px solid var(--border);
  background:var(--card);color:var(--t2);font-family:'Inter',sans-serif;
  font-size:12.5px;font-weight:500;cursor:pointer;transition:all .15s;
  display:flex;align-items:center;justify-content:center;gap:6px;
}
.pvbtn:hover{background:var(--card2);color:var(--t1)}
.spin{width:13px;height:13px;border:2px solid rgba(255,255,255,.2);border-top-color:#fff;border-radius:50%;animation:sp .7s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
`;

function renderMD(raw) {
  return raw
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/```(\w*)\n?([\s\S]*?)```/g,"<pre>$2</pre>")
    .replace(/`([^`\n]+)`/g,"<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/(https?:\/\/[^\s<"]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')
    .replace(/\n/g,"<br>");
}

function ts() {
  return new Date().toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"});
}

export default function ImamAI() {
  const [tab, setTab] = useState("chat");
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [showWelcome, setShowWelcome] = useState(true);

  const [bInd, setBInd] = useState("");
  const [bName, setBName] = useState("");
  const [bDesc, setBDesc] = useState("");
  const [bColor, setBColor] = useState("");
  const [bStyle, setBStyle] = useState("");
  const [bSec, setBSec] = useState("");
  const [bLoading, setBLoading] = useState(false);
  const [genCode, setGenCode] = useState("");
  const [copied, setCopied] = useState(false);

  const msgsRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [msgs, loading]);

  async function sendMsg(text) {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");
    setShowWelcome(false);
    const nh = [...history, { role:"user", content:q }];
    setHistory(nh);
    setMsgs(p => [...p, { role:"usr", text:q, time:ts() }]);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, system:SYSTEM_PROMPT, messages:nh })
      });
      const data = await res.json();
      const reply = data.content?.find(b=>b.type==="text")?.text || "Something went wrong.";
      setHistory(h => [...h, { role:"assistant", content:reply }]);
      setMsgs(p => [...p, { role:"ai", text:reply, time:ts() }]);
    } catch {
      setMsgs(p => [...p, { role:"ai", text:"Connection error. Please try again.", time:ts() }]);
    }
    setLoading(false);
    inputRef.current?.focus();
  }

  async function generateSite() {
    if (!bInd || !bName.trim()) { alert("Industry and Business Name are required!"); return; }
    setBLoading(true); setGenCode("");
    const prompt = `Create a complete, modern, professional single-page HTML website.
Industry: ${bInd}
Business Name: ${bName}
Description: ${bDesc||"A professional business"}
Color Theme: ${bColor||"Dark & Elegant"}
Style: ${bStyle||"Modern"}
Sections: ${bSec||"Hero, About, Services, Contact"}
Rules: Single HTML file only, Google Fonts allowed, mobile responsive, CSS animations, CSS variables, sticky navbar, compelling hero, relevant placeholder content, clean code, footer copyright 2025.
Return ONLY the HTML code starting with <!DOCTYPE html>. Nothing else.`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{role:"user",content:prompt}] })
      });
      const data = await res.json();
      let code = data.content?.find(b=>b.type==="text")?.text || "";
      code = code.replace(/^```html\n?/,"").replace(/^```\n?/,"").replace(/\n?```$/,"").trim();
      setGenCode(code);
    } catch { alert("Generation failed. Try again."); }
    setBLoading(false);
  }

  function copyCode() {
    navigator.clipboard.writeText(genCode).then(()=>{ setCopied(true); setTimeout(()=>setCopied(false),2000); });
  }

  function prevSite() {
    window.open(URL.createObjectURL(new Blob([genCode],{type:"text/html"})),"_blank");
  }

  const starters = [
    "React hooks explain koro",
    "CSS Grid vs Flexbox?",
    "Tailwind v4 new features?",
    "Next.js App Router কী?",
    "TypeScript basics",
    "What's your tech stack?",
  ];

  const navItems = [
    { id:"chat", icon:"💬", label:"Chat" },
    { id:"about", icon:"👤", label:"About" },
    { id:"builder", icon:"🏗️", label:"Website Builder" },
  ];

  return (
    <div className="root">
      <style>{css}</style>

      {/* Top Nav */}
      <div className="nav">
        <div className="nav-logo">I</div>
        <span className="nav-title">Imam AI</span>
        <span className="nav-sub">— Frontend Dev Assistant</span>
        <div className="nav-right">
          <div className="status-badge">
            <span className="sdot" />
            Online
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="body">

        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-label">Navigation</div>
          {navItems.map(n => (
            <div key={n.id} className={`nav-item ${tab===n.id?"active":""}`} onClick={()=>setTab(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </div>
          ))}
          <div className="sidebar-sep" />
          <div className="sidebar-label">Links</div>
          <a className="nav-item" href="https://devimam.vercel.app/" target="_blank" rel="noopener" style={{textDecoration:"none"}}>
            <span className="nav-icon">🌐</span>Portfolio
          </a>
          <a className="nav-item" href="https://github.com/developerimamhn" target="_blank" rel="noopener" style={{textDecoration:"none"}}>
            <span className="nav-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            </span>
            GitHub
          </a>
          <a className="nav-item" href="https://www.linkedin.com/in/developerimam/" target="_blank" rel="noopener" style={{textDecoration:"none"}}>
            <span className="nav-icon">in</span>LinkedIn
          </a>
        </div>

        {/* Main content */}
        <div className="main">

          {/* CHAT */}
          {tab === "chat" && (
            <div className="chat-wrap">
              <div className="msgs" ref={msgsRef}>
                {showWelcome && (
                  <div className="welcome">
                    <h2>Hi, I'm Imam AI 👋</h2>
                    <p>Frontend dev assistant. Ask me anything about React, Next.js, CSS, JavaScript — or about Imam's work and experience. Bengali বা English দুটোতেই কথা বলুন।</p>
                    <div className="starters">
                      {starters.map((s,i) => (
                        <div key={i} className="starter" onClick={()=>sendMsg(s)}>{s}</div>
                      ))}
                    </div>
                  </div>
                )}
                {msgs.map((m,i) => (
                  <div key={i} className={`msg-row ${m.role}`}>
                    <div className="msg-ava">{m.role==="ai"?"I":"U"}</div>
                    <div>
                      <div className="bubble" dangerouslySetInnerHTML={{__html: renderMD(m.text)}} />
                      <span className="btime">{m.time}</span>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="typing-row">
                    <div className="msg-ava" style={{width:28,height:28,borderRadius:"50%",background:"#7c6af7",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:600,flexShrink:0,marginTop:2}}>I</div>
                    <div className="typing-bub"><div className="dots"><span/><span/><span/></div></div>
                  </div>
                )}
              </div>
              <div className="input-area">
                <div className="input-box">
                  <textarea
                    ref={inputRef}
                    className="itxt"
                    rows={1}
                    placeholder="Ask anything about frontend dev…"
                    value={input}
                    onChange={e => { setInput(e.target.value); e.target.style.height="auto"; e.target.style.height=Math.min(e.target.scrollHeight,120)+"px"; }}
                    onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMsg()} }}
                  />
                  <button className="sbtn" onClick={()=>sendMsg()} disabled={loading||!input.trim()}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </button>
                </div>
                <div className="ihint">Powered by Claude · Bengali or English</div>
              </div>
            </div>
          )}

          {/* ABOUT */}
          {tab === "about" && (
            <div className="about-wrap">
              <div className="page-title">About Imam Hossen</div>

              <div className="a-card">
                <div className="a-row">
                  <div className="a-ava">I</div>
                  <div>
                    <div className="a-name">Imam Hossen</div>
                    <div className="a-role">Lead Front-End Developer · 4 years exp</div>
                    <div className="a-loc">📍 Satkhira, Bangladesh</div>
                  </div>
                </div>
                <div className="sec-label">Skills</div>
                <div className="skill-wrap">
                  {["HTML5","CSS3","JavaScript","TypeScript","React.js","Next.js","Redux","Tailwind CSS","Bootstrap","SCSS","Git","GitHub","Figma","Vercel","Netlify","API Integration"].map(s => (
                    <span key={s} className="skill-tag">{s}</span>
                  ))}
                </div>
              </div>

              <div className="a-card">
                <div className="sec-label">Experience</div>
                <div className="exp-item">
                  <div className="exp-title">Lead Front-End Developer</div>
                  <div className="exp-sub">ITO Digital Agency · Satkhira, Bangladesh</div>
                  <div className="exp-period">Oct 2023 – Present</div>
                </div>
                <div className="exp-item">
                  <div className="exp-title">Front-End Developer</div>
                  <div className="exp-sub">Moonbook Branding Studio · Kaliganj, Bangladesh · Improved team performance by 40%</div>
                  <div className="exp-period">Feb 2021 – Aug 2023</div>
                </div>
              </div>

              <div className="a-card">
                <div className="sec-label">Projects</div>
                <div className="pj-item">
                  <div className="pj-hdr">
                    <div className="pj-name">🏪 দুকান POS v2</div>
                    <span className="pj-badge">HTML App</span>
                  </div>
                  <div className="pj-desc">Full POS & inventory management. Bilingual Bengali/English UI, multi-staff login, baki ledger with SMS alerts, profit/loss report, super admin. Android APK via Capacitor.</div>
                  <a href="https://github.com/developerimamhn" target="_blank" rel="noopener" className="pj-link">→ GitHub</a>
                </div>
                <div className="pj-item">
                  <div className="pj-hdr">
                    <div className="pj-name">📰 Pixel & Trends</div>
                    <span className="pj-badge">Newsletter</span>
                  </div>
                  <div className="pj-desc">LinkedIn newsletter covering Vite 8, Tailwind v4.2, and modern frontend trends.</div>
                  <a href="https://www.linkedin.com/in/developerimam/" target="_blank" rel="noopener" className="pj-link">→ LinkedIn</a>
                </div>
                <div className="pj-item" style={{borderBottom:"none",paddingBottom:0}}>
                  <div className="pj-name" style={{marginBottom:8}}>GitHub Repositories</div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                    {["aiagent","bigibyte","bitstamp","fixiai","conflux","cxcorex"].map(r => (
                      <a key={r} href={`https://github.com/developerimamhn/${r}`} target="_blank" rel="noopener" className="pj-link">⚡ {r}</a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="a-card">
                <div className="sec-label">Social Links</div>
                <div className="so-grid">
                  {[
                    { href:"https://github.com/developerimamhn", name:"GitHub", handle:"developerimamhn", bg:"rgba(255,255,255,.06)", icon:<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg> },
                    { href:"https://www.linkedin.com/in/developerimam/", name:"LinkedIn", handle:"developerimam", bg:"rgba(10,102,194,.15)", icon:<svg width="13" height="13" viewBox="0 0 24 24" fill="#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
                    { href:"https://x.com/DeveloperImam", name:"X / Twitter", handle:"DeveloperImam", bg:"rgba(255,255,255,.06)", icon:<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
                    { href:"https://www.instagram.com/developerimam/", name:"Instagram", handle:"developerimam", bg:"rgba(225,48,108,.1)", icon:<span style={{fontSize:13}}>📷</span> },
                  ].map((s,i) => (
                    <a key={i} href={s.href} target="_blank" rel="noopener" className="so-card">
                      <div className="so-ico" style={{background:s.bg}}>{s.icon}</div>
                      <div><div className="so-name">{s.name}</div><div className="so-handle">{s.handle}</div></div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="a-card">
                <div className="sec-label">Contact</div>
                <div className="contact-row">
                  <span>✉️</span>
                  <div>
                    <div className="contact-val">imam.frontend404@gmail.com</div>
                    <div className="contact-lab">Open for work & collaboration</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* BUILDER */}
          {tab === "builder" && (
            <div className="bld-wrap">
              <div className="page-title">AI Website Builder</div>
              <p className="bld-info">Enter your industry and business info — the AI will generate a complete, ready-to-use website for you.</p>

              <div className="form-card">
                <div className="fg">
                  <div className="flab">Industry <span className="freq">* required</span></div>
                  <select className="fsel" value={bInd} onChange={e=>setBInd(e.target.value)}>
                    <option value="">Select industry…</option>
                    {["Restaurant / Cafe","Portfolio / Personal Brand","E-Commerce / Shop","Agency / Studio","Healthcare / Clinic","Education / Coaching","Real Estate","SaaS / Tech Product","NGO / Non-Profit","Photography / Creative","Fitness / Gym","Other"].map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="fg">
                  <div className="flab">Business / Brand Name <span className="freq">* required</span></div>
                  <input type="text" className="fi" placeholder="e.g. Dhaka Bites, PixelStudio…" value={bName} onChange={e=>setBName(e.target.value)} />
                </div>
                <div className="fg">
                  <div className="flab">Description (optional)</div>
                  <textarea className="fta" placeholder="What does your business do? Who is your audience?" value={bDesc} onChange={e=>setBDesc(e.target.value)} />
                </div>
                <div className="frow">
                  <div className="fg">
                    <div className="flab">Color Theme</div>
                    <select className="fsel" value={bColor} onChange={e=>setBColor(e.target.value)}>
                      <option value="">Auto</option>
                      {["Dark & Elegant","Light & Minimal","Bold & Colorful","Warm & Earthy","Blue & Professional","Green & Nature"].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="fg">
                    <div className="flab">Design Style</div>
                    <select className="fsel" value={bStyle} onChange={e=>setBStyle(e.target.value)}>
                      <option value="">Modern</option>
                      {["Minimalist","Glassmorphism","Brutalist","Retro / Vintage","Luxury / Premium"].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div className="fg">
                  <div className="flab">Sections</div>
                  <input type="text" className="fi" placeholder="e.g. Hero, About, Services, Gallery, Contact" value={bSec} onChange={e=>setBSec(e.target.value)} />
                </div>
                <button className="gbtn" onClick={generateSite} disabled={bLoading}>
                  {bLoading ? <><div className="spin"/>Generating…</> : <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                    Generate Website
                  </>}
                </button>
              </div>

              {genCode && (
                <div className="code-card">
                  <div className="code-hdr">
                    <span>{bName.toLowerCase().replace(/[^a-z0-9]/g,"-")}.html</span>
                    <button className="cpybtn" onClick={copyCode}>{copied?"✓ Copied":"Copy Code"}</button>
                  </div>
                  <div className="cbody">{genCode}</div>
                  <button className="pvbtn" onClick={prevSite}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    Open Live Preview
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

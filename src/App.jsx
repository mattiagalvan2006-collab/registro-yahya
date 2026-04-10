import { useState, useEffect, useRef } from "react";

// ── SUPABASE ──
const SB_URL = 'https://ylkouvllrjryrkzlvknr.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlsa291dmxscmpyeXJremx2a25yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwMjY4MjQsImV4cCI6MjA5MDYwMjgyNH0.K-4YZdk7O7w0T5RrVEHE7lvoF23vG87RETxyCVO2l68';
const HEADERS = { 'apikey': SB_KEY, 'Authorization': `Bearer ${SB_KEY}`, 'Content-Type': 'application/json' };

async function sbGet(id) {
  const r = await fetch(`${SB_URL}/rest/v1/registro?id=eq.yahya_${id}&select=data`, { headers: HEADERS });
  const j = await r.json();
  return j && j[0] ? j[0].data : null;
}

async function sbSet(id, data) {
  await fetch(`${SB_URL}/rest/v1/registro?id=eq.yahya_${id}`, {
    method: 'PATCH',
    headers: { ...HEADERS, 'Prefer': 'return=minimal' },
    body: JSON.stringify({ data, updated_at: new Date().toISOString() })
  });
}

// ── COSTANTI ──
const MT = 600;
const BASE_ORE_LEZ  = 402 + 67;   // 469h — aggiornato al 10/04
const BASE_ORE_SVOL = 359.83 + 50; // 409.83h
const BASE_ORE_ASS  = 42.17 + 17;  // 59.17h
const DATA_OGGI = '2026-04-10';
const SVOLTI = ['2026-03-25','2026-03-26','2026-03-27','2026-03-30',
  '2026-03-31','2026-04-01','2026-04-02','2026-04-07','2026-04-08','2026-04-09','2026-04-10'];

const DEFAULT_PRESENZE = [];

const DEFAULT_MODULI = [
  {codice:'UF04',nome:'Tecniche di problem solving',ore:3},
  {codice:'UF07',nome:'Tecniche di analisi dei dati',ore:4},
  {codice:'UF12',nome:'Tecniche di project management e gestione della commessa',ore:4},
  {codice:'UF13',nome:'Comunicazione commerciale',ore:0},
  {codice:'UF18',nome:'Analisi di benchmarking e di customer satisfaction',ore:0},
  {codice:'UF19',nome:'Configurazione di prodotto standard, semi-custom e custom',ore:8},
  {codice:'UF20',nome:'Preventivazione e costificazione di commessa',ore:4},
  {codice:'UF21',nome:'Calcolo finanziario per la cessione di tecnologia',ore:0},
  {codice:'UF22',nome:'Laboratorio di tecnologia dei materiali',ore:0},
];

const CAL = [
  {data:'2026-03-25',g:'Mercoledì',lez:[{o:'13:30–17:30',h:4,uf:'UF20 Preventivazione e costificazione di commessa',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-03-26',g:'Giovedì',lez:[{o:'09:00–12:00',h:3,uf:'UF04 Tecniche di problem solving',doc:'Zanetti Alessandro',luogo:'Via Bigari - Aula 306'},{o:'13:00–17:00',h:4,uf:'UF19 Configurazione di prodotto standard, semi-custom e custom',doc:'Grillini Andrea',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-03-27',g:'Venerdì',lez:[{o:'09:00–13:00',h:4,uf:'UF07 Tecniche di analisi dei dati',doc:'Guglielmini Simone',luogo:'Via Bigari - Aula 306'},{o:'14:00–18:00',h:4,uf:'—',doc:'',luogo:''}]},
  {data:'2026-03-30',g:'Lunedì',lez:[{o:'09:00–13:00',h:4,uf:'UF12 Tecniche di project management e gestione della commessa',doc:'Parenti Pier Paolo',luogo:'Via Bigari - Aula 306'},{o:'13:30–17:30',h:4,uf:'UF19 Configurazione di prodotto standard, semi-custom e custom',doc:'Grillini Andrea',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-03-31',g:'Martedì',lez:[{o:'09:00–11:00',h:2,uf:'UF13 Comunicazione commerciale',doc:'G.D. - Chidichimo Maria Teresa',luogo:'G.D spa / MAST - Via Speranza 42',nota:'Staremo lì fino alle 12 poi rientriamo in aula'},{o:'13:30–17:30',h:4,uf:'UF18 Analisi di benchmarking e di customer satisfaction',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-01',g:'Mercoledì',lez:[{o:'09:30–12:30',h:3,uf:'UF04 Tecniche di problem solving',doc:'Zanetti Alessandro',luogo:'Aula PACKLAB'},{o:'13:30–17:30',h:4,uf:'UF22 Laboratorio di tecnologia dei materiali',doc:'Sartori Vincenzo',luogo:'Aula DGLabG9'}]},
  {data:'2026-04-02',g:'Giovedì',lez:[{o:'09:00–13:00',h:4,uf:'UF18 Analisi di benchmarking e di customer satisfaction',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'},{o:'13:30–17:30',h:4,uf:'UF18 Analisi di benchmarking e di customer satisfaction',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-07',g:'Martedì',lez:[{o:'09:00–13:00',h:4,uf:'UF12 Tecniche di project management e gestione della commessa',doc:'Parenti Pier Paolo',luogo:'Via Bigari - Aula 306'},{o:'13:30–17:30',h:4,uf:'UF18 Analisi di benchmarking e di customer satisfaction',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-08',g:'Mercoledì',lez:[{o:'09:00–13:00',h:4,uf:'UF22 Laboratorio di tecnologia dei materiali',doc:'Sartori Vincenzo',luogo:'Aula PACKLAB',nota:'Staremo tutto il giorno in Laboratorio FAV'},{o:'14:00–18:00',h:4,uf:'UF22 Laboratorio di tecnologia dei materiali',doc:'Sartori Vincenzo',luogo:'Aula PACKLAB'}]},
  {data:'2026-04-09',g:'Giovedì',lez:[{o:'09:00–13:00',h:4,uf:'UF12 Tecniche di project management e gestione della commessa',doc:'Parenti Pier Paolo',luogo:'Via Bigari - Aula 306'},{o:'14:00–18:00',h:4,uf:'UF19 Configurazione di prodotto standard, semi-custom e custom',doc:'Grillini Andrea',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-10',g:'Venerdì',lez:[{o:'09:00–12:00',h:3,uf:'UF04 Tecniche di problem solving',doc:'Zanetti Alessandro',luogo:'Via Bigari - Aula 306',nota:'Verifica/Test finale'},{o:'13:30–17:30',h:4,uf:'UF07 Tecniche di analisi dei dati',doc:'Guglielmini Simone',luogo:'Via Bigari - Aula 306',nota:'Verifica finale'}]},
  {data:'2026-04-13',g:'Lunedì',lez:[{o:'09:00–13:00',h:4,uf:'UF19 Configurazione di prodotto standard, semi-custom e custom',doc:'Grillini Andrea',luogo:'Aula PACKLAB'},{o:'13:30–14:30',h:1,uf:'UF19 Configurazione di prodotto standard, semi-custom e custom',doc:'Chidichimo Maria Teresa',luogo:'Aula PACKLAB'}]},
  {data:'2026-04-14',g:'Martedì',lez:[{o:'09:00–13:00',h:4,uf:'UF12 Tecniche di project management e gestione della commessa',doc:'Parenti Pier Paolo',luogo:'Via Bigari - Aula 306'},{o:'13:30–17:30',h:4,uf:'UF18 Analisi di benchmarking e di customer satisfaction',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-15',g:'Mercoledì',lez:[{o:'09:00–13:00',h:4,uf:'UF21 Calcolo finanziario per la cessione di tecnologia',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'},{o:'13:30–17:30',h:4,uf:'UF21 Calcolo finanziario per la cessione di tecnologia',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-16',g:'Giovedì',lez:[{o:'09:00–13:00',h:4,uf:'UF20 Preventivazione e costificazione di commessa',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'},{o:'13:30–17:30',h:4,uf:'UF21 Calcolo finanziario per la cessione di tecnologia',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-17',g:'Venerdì',lez:[{o:'09:00–13:00',h:4,uf:'UF19 Configurazione di prodotto standard, semi-custom e custom',doc:'Grillini Andrea',luogo:'Aula PACKLAB',nota:"Test finale + pausa pranzo all'Arci di San Lazzaro"}]},
  {data:'2026-04-20',g:'Lunedì',lez:[{o:'14:00–18:00',h:4,uf:'UF21 Calcolo finanziario per la cessione di tecnologia',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-21',g:'Martedì',lez:[{o:'09:00–13:00',h:4,uf:'UF21 Calcolo finanziario per la cessione di tecnologia',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'},{o:'13:30–17:30',h:4,uf:'UF20 Preventivazione e costificazione di commessa',doc:'Verde Massimiliano',luogo:'Via Bigari - Aula 306'}]},
  {data:'2026-04-22',g:'Mercoledì',lez:[{o:'09:00–13:00',h:4,uf:'UF19 Configurazione di prodotto standard, semi-custom e custom',doc:'Chidichimo Maria Teresa',luogo:'Via Bigari - Aula 306',nota:'Consegna documenti per inizio stage'},{o:'14:00–18:00',h:4,uf:'—',doc:'',luogo:'',nota:'Liberi'}]},
  {data:'2026-04-23',g:'Giovedì',lez:[{o:'09:00–13:00',h:4,uf:'—',doc:'',luogo:'',nota:'Inizio stage'}]},
];

// ── HELPERS ──
const fd  = d => { if(!d) return ''; const [y,m,g]=d.split('-'); return `${g}/${m}/${y}`; };
const fom = ore => { const t=Math.round(ore*60),h=Math.floor(t/60),m=t%60; return h>0&&m>0?`${h}h ${m}min`:h>0?`${h}h`:`${m}min`; };

function ricalcolaModuli(presenze, base) {
  const datePresenti = new Set([...SVOLTI, ...presenze.map(p=>p.data)]);
  const orePerUF = {};
  CAL.forEach(g => {
    if (!datePresenti.has(g.data)) return;
    g.lez.forEach(l => {
      const match = l.uf && l.uf.match(/^(UF\d+)/i);
      if (!match) return;
      const cod = match[1].toUpperCase();
      orePerUF[cod] = (orePerUF[cod]||0) + l.h;
    });
  });
  return base.map(m => ({ ...m, ore: orePerUF[m.codice] !== undefined ? orePerUF[m.codice] : m.ore }));
}

// ── APP ──
export default function App() {
  const [tab, setTab]         = useState('presenze');
  const [presenze, setPresenze] = useState(null);
  const [moduli, setModuli]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus]   = useState(''); // 'saving'|'ok'|'err'
  const statusTimer = useRef(null);

  const [pData, setPData] = useState('');
  const [pOreG, setPOreG] = useState('');
  const [tipo, setTipo]   = useState('p');
  const [mins, setMins]   = useState(0);
  const [pNota, setPNota] = useState('');
  const [mNome, setMNome] = useState('');
  const [mOre, setMOre]   = useState('');

  // ── CARICA da Supabase ──
  useEffect(() => {
    (async () => {
      try {
        let p = await sbGet('presenze');
        let m = await sbGet('moduli');
        if (!p || p.length === 0) p = DEFAULT_PRESENZE;
        if (!m || m.length === 0) m = DEFAULT_MODULI;
        const pm = ricalcolaModuli(p, m.length ? m : DEFAULT_MODULI);
        setPresenze(p);
        setModuli(pm);
      } catch(e) {
        setPresenze(DEFAULT_PRESENZE);
        setModuli(ricalcolaModuli(DEFAULT_PRESENZE, DEFAULT_MODULI));
      }
      setLoading(false);
    })();
  }, []);

  // ── SALVA su Supabase ──
  const salva = async (p, m) => {
    if (statusTimer.current) clearTimeout(statusTimer.current);
    setStatus('saving');
    try {
      await Promise.all([sbSet('presenze', p), sbSet('moduli', m)]);
      setStatus('ok');
    } catch(e) {
      setStatus('err');
    }
    statusTimer.current = setTimeout(() => setStatus(''), 2500);
  };

  // ── STATS ──
  const p = presenze || [];
  const addLez  = p.reduce((s,x)=>s+x.oG,0);
  const addSvol = p.reduce((s,x)=>s+x.oP,0);
  const addAss  = p.reduce((s,x)=>s+x.oA,0);
  const totLez  = BASE_ORE_LEZ + addLez;
  const totSvol = BASE_ORE_SVOL + addSvol;
  const totAss  = BASE_ORE_ASS + addAss;
  const totRim  = Math.max(0, MT - totLez);
  const pctCorso = Math.min(100,(totSvol/MT)*100);
  const pctPres  = totLez > 0 ? Math.min(100,(totSvol/totLez)*100) : 0;
  const pctLez   = Math.min(100,(totLez/MT)*100);

  // ── AGGIUNGI PRESENZA ──
  const addPresenza = async () => {
    if (!pData) { alert('Inserisci una data'); return; }
    const oreG = parseFloat(pOreG);
    if (!oreG || oreG <= 0) { alert('Inserisci le ore di lezione della giornata'); return; }
    let oA=0, oP=oreG;
    if (tipo==='a') { oA=oreG; oP=0; }
    else if (tipo==='ap') { oA=mins/60; oP=Math.max(0,oreG-oA); }
    const np = [...p, {data:pData,tipo,oG:oreG,oP,oA,nota:pNota}].sort((a,b)=>b.data.localeCompare(a.data));
    const nm = ricalcolaModuli(np, DEFAULT_MODULI);
    setPresenze(np); setModuli(nm);
    await salva(np, nm);
    setPData(''); setPOreG(''); setPNota(''); setMins(0); setTipo('p');
  };

  const delPresenza = async i => {
    const np = p.filter((_,idx)=>idx!==i);
    const nm = ricalcolaModuli(np, DEFAULT_MODULI);
    setPresenze(np); setModuli(nm);
    await salva(np, nm);
  };

  // ── AGGIUNGI MODULO ──
  const addModulo = async () => {
    if (!mNome.trim()) { alert('Inserisci il nome'); return; }
    const match = mNome.match(/^(UF\d+)/i);
    const nm = [...(moduli||[]), { codice: match?match[1].toUpperCase():'—', nome: mNome.replace(/^UF\d+\s*/i,''), ore: parseFloat(mOre)||0 }];
    setModuli(nm);
    await salva(p, nm);
    setMNome(''); setMOre('');
  };

  const delModulo = async i => {
    const nm = (moduli||[]).filter((_,idx)=>idx!==i);
    setModuli(nm);
    await salva(p, nm);
  };

  const minLabel = m => { const h=Math.floor(m/60),r=m%60; return m===0?'0 min':h>0?(r>0?`${h}h ${r}min`:`${h}h`):r+' min'; };
  const now = new Date();

  // ── STILI ──
  const inp = {width:'100%',background:'#1e2029',border:'1px solid rgba(255,255,255,0.13)',borderRadius:8,padding:'10px 12px',color:'#f0f0ee',fontSize:16,fontFamily:"'DM Sans',sans-serif",outline:'none',WebkitAppearance:'none'};
  const lbl = {display:'block',fontSize:10,color:'#555868',textTransform:'uppercase',letterSpacing:'.07em',marginBottom:4,fontFamily:"'DM Mono',monospace"};
  const fpanel = {background:'#16181f',border:'1px solid rgba(255,255,255,0.07)',borderRadius:12,padding:'1rem',marginBottom:'1.25rem'};
  const card = {background:'#16181f',border:'1px solid rgba(255,255,255,0.07)',borderRadius:12,padding:'12px 14px',marginBottom:8};
  const mono = {fontFamily:"'DM Mono',monospace",fontSize:12,color:'#f0f0ee'};
  const btnSub = {width:'100%',marginTop:10,padding:13,background:'linear-gradient(135deg,#5b8cff,#7c5cfc)',border:'none',borderRadius:8,color:'#fff',fontSize:15,fontWeight:600,cursor:'pointer'};
  const dbtn = {background:'none',border:'none',cursor:'pointer',color:'#555868',fontSize:14,padding:'4px 8px'};
  const slbl = {fontSize:9,color:'#555868',textTransform:'uppercase',letterSpacing:'.06em',fontFamily:"'DM Mono',monospace",marginBottom:2};
  const bdg = t => { const m={p:['rgba(62,207,142,0.1)','#3ecf8e'],a:['rgba(255,92,92,0.1)','#ff5c5c'],ap:['rgba(245,166,35,0.1)','#f5a623'],base:['rgba(255,255,255,0.05)','#555868']}; return {display:'inline-block',padding:'2px 10px',borderRadius:99,fontSize:11,fontWeight:500,background:m[t][0],color:m[t][1]}; };
  const tbtn = (t,active) => { const c={p:'#3ecf8e',a:'#ff5c5c',ap:'#f5a623'}; const bg={p:'rgba(62,207,142,0.1)',a:'rgba(255,92,92,0.1)',ap:'rgba(245,166,35,0.1)'}; return {padding:'8px 14px',border:`1px solid ${active?c[t]:'rgba(255,255,255,0.13)'}`,borderRadius:99,cursor:'pointer',fontSize:13,background:active?bg[t]:'transparent',color:active?c[t]:'#8a8d99',fontFamily:"'DM Sans',sans-serif"}; };

  if (loading) return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'100vh',background:'#0e0f13',gap:12}}>
      <div style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.9rem',background:'linear-gradient(135deg,#fff,#5b8cff)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Yahya Garnoui</div>
      <div style={{color:'#555868',fontFamily:"'DM Mono',monospace",fontSize:12}}>Connessione al database...</div>
    </div>
  );

  return (
    <div style={{background:'#0e0f13',minHeight:'100vh',fontFamily:"'DM Sans',sans-serif",color:'#f0f0ee'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{-webkit-text-size-adjust:100%}
        input:focus,select:focus{border-color:#5b8cff !important;outline:none}
        ::-webkit-scrollbar{display:none}
      `}</style>

      <div style={{maxWidth:1100,margin:'0 auto',padding:'1.25rem 1rem'}}>

        {/* HEADER */}
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:8,paddingBottom:'1.25rem',borderBottom:'1px solid rgba(255,255,255,0.07)',marginBottom:'1.25rem',flexWrap:'wrap'}}>
          <div>
            <div style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.9rem',fontWeight:400,background:'linear-gradient(135deg,#fff,#5b8cff)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Yahya Garnoui</div>
            <div style={{color:'#8a8d99',fontSize:12,fontFamily:"'DM Mono',monospace",marginTop:2}}>ITS Maker · Registro Elettronico Personale</div>
          </div>
          <div style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:'#555868',textAlign:'right',lineHeight:1.8}}>
            {now.toLocaleDateString('it-IT',{weekday:'long',day:'2-digit',month:'long',year:'numeric'})}<br/>Anno formativo 2025/2026
          </div>
        </div>

        {/* STATS */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,marginBottom:'1rem'}}>
          {[
            {lbl:'Totale corso',    val:`${MT} h`,               color:'#f0f0ee', bar:'rgba(255,255,255,0.13)'},
            {lbl:'Ore lezione eff.',val:`${totLez.toFixed(2)} h`,color:'#5b8cff', bar:'linear-gradient(90deg,#5b8cff,#7c5cfc)'},
            {lbl:'Ore svolte',      val:`${totSvol.toFixed(2)} h`,color:'#3ecf8e',bar:'#3ecf8e'},
            {lbl:'Ore assenza',     val:`${totAss.toFixed(2)} h`,color:'#f5a623', bar:'#f5a623'},
            {lbl:'% Presenza',      val:`${pctPres.toFixed(2)}%`,color:'#a78bfa', bar:'#a78bfa'},
            {lbl:'Rimanenti',       val:`${totRim.toFixed(2)} h`,color:'#f0f0ee', bar:'rgba(255,255,255,0.13)'},
          ].map((c,i)=>(
            <div key={i} style={{background:'#16181f',border:'1px solid rgba(255,255,255,0.07)',borderRadius:12,padding:'.75rem 1rem',position:'relative',overflow:'hidden'}}>
              <div style={{position:'absolute',top:0,left:0,right:0,height:2,background:c.bar}}/>
              <div style={{fontSize:9,color:'#555868',textTransform:'uppercase',letterSpacing:'.08em',marginBottom:4,fontFamily:"'DM Mono',monospace",lineHeight:1.3}}>{c.lbl}</div>
              <div style={{fontSize:17,fontWeight:600,color:c.color,lineHeight:1.2}}>{c.val}</div>
            </div>
          ))}
        </div>

        {/* PROGRESS */}
        <div style={{background:'#16181f',border:'1px solid rgba(255,255,255,0.07)',borderRadius:12,padding:'1rem 1.25rem',display:'flex',flexDirection:'column',gap:12,marginBottom:'1rem'}}>
          {[
            {lbl:'Avanzamento corso totale (600 h)', val:`${pctCorso.toFixed(2)}%`, pct:pctCorso, bar:'linear-gradient(90deg,#5b8cff,#7c5cfc)'},
            {lbl:'Percentuale di presenza',          val:`${pctPres.toFixed(2)}%`,  pct:pctPres,  bar:'#3ecf8e'},
            {lbl:'Ore lezione su totale corso',      val:`${totLez.toFixed(0)} / ${MT} h`, pct:pctLez, bar:'#f5a623'},
          ].map((b,i)=>(
            <div key={i}>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'#8a8d99',marginBottom:5,gap:8,flexWrap:'wrap'}}>
                <span>{b.lbl}</span><strong style={{color:'#f0f0ee',fontWeight:500}}>{b.val}</strong>
              </div>
              <div style={{height:5,background:'rgba(255,255,255,0.05)',borderRadius:99,overflow:'hidden'}}>
                <div style={{height:'100%',borderRadius:99,background:b.bar,width:`${b.pct.toFixed(1)}%`,transition:'width .8s'}}/>
              </div>
            </div>
          ))}
        </div>

        {/* STATUS */}
        {status && (
          <div style={{textAlign:'right',fontSize:11,fontFamily:"'DM Mono',monospace",marginBottom:8,color:status==='saving'?'#555868':status==='ok'?'#3ecf8e':'#ff5c5c'}}>
            {status==='saving'?'Salvataggio...':status==='ok'?'✓ Salvato su Supabase':'✗ Errore di connessione'}
          </div>
        )}

        {/* TABS */}
        <div style={{display:'flex',borderBottom:'1px solid rgba(255,255,255,0.07)',marginBottom:'1.25rem',overflowX:'auto'}}>
          {[['presenze','Presenze'],['moduli','Moduli / UF'],['calendario','Calendario']].map(([t,l])=>(
            <button key={t} onClick={()=>setTab(t)} style={{flex:1,minWidth:90,padding:'10px 12px',fontSize:13,fontWeight:500,color:tab===t?'#f0f0ee':'#555868',background:'none',border:'none',cursor:'pointer',borderBottom:tab===t?'2px solid #5b8cff':'2px solid transparent',marginBottom:-1,whiteSpace:'nowrap',fontFamily:"'DM Sans',sans-serif"}}>
              {l}
            </button>
          ))}
        </div>

        {/* ══ PRESENZE ══ */}
        {tab==='presenze' && (
          <div>
            <div style={{background:'#16181f',border:'1px solid rgba(91,140,255,0.2)',borderRadius:12,padding:'.875rem 1rem',marginBottom:'1rem',fontSize:12,color:'#8a8d99',lineHeight:1.7}}>
              La riga grigia è il <span style={{color:'#5b8cff',fontWeight:500}}>dato base al 10/04/2026</span> fornito dalla scuola.
            </div>
            <div style={fpanel}>
              <div style={{fontSize:10,color:'#555868',textTransform:'uppercase',letterSpacing:'.09em',marginBottom:'1rem',fontFamily:"'DM Mono',monospace"}}>Aggiungi giornata</div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:10}}>
                <div><label style={lbl}>Data</label><input type="date" value={pData} onChange={e=>setPData(e.target.value)} style={inp}/></div>
                <div><label style={lbl}>Ore giornata</label><input type="number" value={pOreG} onChange={e=>setPOreG(e.target.value)} min={0} max={12} step={0.5} placeholder="es. 6" style={inp}/></div>
              </div>
              <div style={{marginBottom:10}}>
                <label style={lbl}>Tipo giornata</label>
                <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                  {[['p','Presente'],['a','Assente'],['ap','Parziale']].map(([t,l])=>(
                    <button key={t} style={tbtn(t,tipo===t)} onClick={()=>setTipo(t)}>{l}</button>
                  ))}
                </div>
              </div>
              {tipo==='ap' && (
                <div style={{background:'#1e2029',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,padding:12,marginBottom:10}}>
                  <div style={{fontSize:10,color:'#555868',textTransform:'uppercase',letterSpacing:'.07em',fontFamily:"'DM Mono',monospace",marginBottom:8}}>Minuti di assenza</div>
                  <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}}>
                    {[10,15,20,30,45,60].map(m=>(
                      <button key={m} onClick={()=>setMins(m)} style={{padding:'8px 12px',border:`1px solid ${mins===m?'#f5a623':'rgba(255,255,255,0.13)'}`,borderRadius:99,cursor:'pointer',fontSize:13,background:'transparent',color:mins===m?'#f5a623':'#8a8d99',fontFamily:"'DM Sans',sans-serif"}}>
                        {m<60?`${m} min`:'1 h'}
                      </button>
                    ))}
                  </div>
                  <div style={{display:'flex',gap:12,alignItems:'flex-end'}}>
                    <div style={{flex:1}}><label style={lbl}>Minuti personalizzati</label><input type="number" value={mins||''} onChange={e=>setMins(parseInt(e.target.value)||0)} min={1} max={720} placeholder="es. 25" style={inp}/></div>
                    <div style={{paddingBottom:10,fontFamily:"'DM Mono',monospace",fontSize:13,color:'#f5a623'}}>→ {minLabel(mins)}</div>
                  </div>
                </div>
              )}
              <div style={{marginBottom:10}}><label style={lbl}>Nota (opzionale)</label><input type="text" value={pNota} onChange={e=>setPNota(e.target.value)} placeholder="es. visita medica, ritardo..." style={inp}/></div>
              <button style={btnSub} onClick={addPresenza}>+ Aggiungi giornata</button>
            </div>

            {/* RIGA BASE */}
            <div style={{...card,borderColor:'rgba(255,255,255,0.04)'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
                <span style={{fontFamily:"'DM Mono',monospace",fontSize:13,color:'#8a8d99'}}>fino al 10/04/2026</span>
                <span style={bdg('base')}>Dato scuola</span>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'4px 12px'}}>
                {[['Ore lezione',`${BASE_ORE_LEZ} h`,'#f0f0ee'],['Presenti',`${BASE_ORE_SVOL} h`,'#3ecf8e'],['Assenza',fom(BASE_ORE_ASS),'#f5a623']].map(([l,v,c])=>(
                  <div key={l}><div style={slbl}>{l}</div><div style={{...mono,color:c}}>{v}</div></div>
                ))}
              </div>
            </div>

            {p.length===0 && <div style={{textAlign:'center',color:'#555868',padding:'2rem',fontSize:13,fontStyle:'italic'}}>Nessuna giornata aggiuntiva</div>}
            {p.map((px,i)=>(
              <div key={i} style={card}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
                  <span style={{fontFamily:"'DM Mono',monospace",fontSize:13,fontWeight:500}}>{fd(px.data)}</span>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <span style={bdg(px.tipo==='p'?'p':px.tipo==='a'?'a':'ap')}>{px.tipo==='p'?'Presente':px.tipo==='a'?'Assente':'Parziale'}</span>
                    <button style={dbtn} onClick={()=>delPresenza(i)}>✕</button>
                  </div>
                </div>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'4px 12px'}}>
                  {[['Ore lezione',`${px.oG.toFixed(2)} h`,'#f0f0ee'],['Presenti',`${px.oP.toFixed(2)} h`,'#3ecf8e'],['Assenza',px.oA>0?fom(px.oA):'—',px.oA>0?'#f5a623':'#555868']].map(([l,v,c])=>(
                    <div key={l}><div style={slbl}>{l}</div><div style={{...mono,color:c}}>{v}</div></div>
                  ))}
                </div>
                {px.nota && <div style={{marginTop:6,fontSize:12,color:'#8a8d99',borderTop:'1px solid rgba(255,255,255,0.07)',paddingTop:6}}>{px.nota}</div>}
              </div>
            ))}
          </div>
        )}

        {/* ══ MODULI ══ */}
        {tab==='moduli' && (
          <div>
            <div style={fpanel}>
              <div style={{fontSize:10,color:'#555868',textTransform:'uppercase',letterSpacing:'.09em',marginBottom:'1rem',fontFamily:"'DM Mono',monospace"}}>Aggiungi / Aggiorna UF</div>
              <div style={{display:'grid',gap:10,marginBottom:10}}>
                <div><label style={lbl}>Codice + Nome UF</label><input type="text" value={mNome} onChange={e=>setMNome(e.target.value)} placeholder="es. UF05 Nome modulo" style={inp}/></div>
                <div><label style={lbl}>Ore svolte</label><input type="number" value={mOre} onChange={e=>setMOre(e.target.value)} min={0} step={0.5} style={inp}/></div>
              </div>
              <button style={btnSub} onClick={addModulo}>+ Aggiungi UF</button>
            </div>
            {(moduli||[]).map((m,i)=>(
              <div key={i} style={{...card,display:'flex',justifyContent:'space-between',alignItems:'center',gap:10}}>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:'#5b8cff',marginBottom:3}}>{m.codice}</div>
                  <div style={{fontSize:13}}>{m.nome}</div>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:10,flexShrink:0}}>
                  <span style={{fontFamily:"'DM Mono',monospace",fontSize:14,fontWeight:500,color:m.ore>0?'#3ecf8e':'#555868'}}>{m.ore>0?`${m.ore} h`:'—'}</span>
                  <button style={dbtn} onClick={()=>delModulo(i)}>✕</button>
                </div>
              </div>
            ))}
            <div style={{textAlign:'right',fontSize:12,color:'#555868',fontFamily:"'DM Mono',monospace",marginTop:8}}>
              Totale: <span style={{color:'#5b8cff'}}>{(moduli||[]).reduce((s,m)=>s+m.ore,0).toFixed(1)}</span> h
            </div>
          </div>
        )}

        {/* ══ CALENDARIO ══ */}
        {tab==='calendario' && (
          <div>
            <div style={{fontSize:11,color:'#555868',fontFamily:"'DM Mono',monospace",marginBottom:'1rem'}}>Calendario lezioni 25/03 – 23/04/2026 · Aggiornato al 10/04/2026</div>
            {CAL.map((g,i)=>{
              const sv = SVOLTI.includes(g.data) || p.some(px=>px.data===g.data);
              const og = g.data===DATA_OGGI;
              const border = sv?'rgba(62,207,142,0.35)':og?'rgba(245,166,35,0.45)':'rgba(255,255,255,0.07)';
              const pill = sv
                ?<span style={{fontSize:10,padding:'2px 9px',borderRadius:99,fontWeight:600,textTransform:'uppercase',background:'rgba(62,207,142,0.1)',color:'#3ecf8e'}}>Svolto</span>
                :og?<span style={{fontSize:10,padding:'2px 9px',borderRadius:99,fontWeight:600,textTransform:'uppercase',background:'rgba(245,166,35,0.1)',color:'#f5a623'}}>Oggi</span>
                :<span style={{fontSize:10,padding:'2px 9px',borderRadius:99,fontWeight:600,textTransform:'uppercase',background:'rgba(255,255,255,0.04)',color:'#555868'}}>Programmato</span>;
              const tot = g.lez.reduce((s,l)=>s+l.h,0);
              const [y,m,d] = g.data.split('-');
              return (
                <div key={i} style={{background:'#16181f',border:`1px solid ${border}`,borderRadius:12,marginBottom:10,overflow:'hidden'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 14px',background:'#1e2029',borderBottom:'1px solid rgba(255,255,255,0.07)',gap:8}}>
                    <span style={{fontFamily:"'DM Mono',monospace",fontSize:13,fontWeight:500}}>{d}/{m}/{y} — {g.g}</span>
                    <div style={{display:'flex',alignItems:'center',gap:8,flexShrink:0}}>{pill}<span style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:'#555868'}}>{tot}h</span></div>
                  </div>
                  {g.lez.map((l,j)=>(
                    <div key={j} style={{padding:'9px 14px',borderBottom:j<g.lez.length-1?'1px solid rgba(255,255,255,0.07)':'none',fontSize:12}}>
                      <div style={{display:'flex',gap:10,alignItems:'flex-start'}}>
                        <span style={{fontFamily:"'DM Mono',monospace",color:'#555868',whiteSpace:'nowrap',flexShrink:0,minWidth:90,paddingTop:1}}>{l.o}</span>
                        <span style={{flex:1}}>
                          {l.uf}
                          {l.luogo&&<div style={{fontSize:11,color:'#555868',marginTop:2}}>{l.luogo}</div>}
                          {l.nota&&<div style={{fontSize:11,color:'#f5a623',marginTop:2}}>⚑ {l.nota}</div>}
                        </span>
                      </div>
                      {l.doc&&<div style={{fontSize:11,color:'#555868',marginTop:4,paddingLeft:100}}>{l.doc}</div>}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

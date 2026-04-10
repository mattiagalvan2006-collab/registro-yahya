export const MT = 600
export const BASE_ORE_LEZ  = 402
export const BASE_ORE_SVOL = 360.67
export const BASE_ORE_ASS  = 41.33
export const DATA_OGGI = '2026-03-30'
export const SVOLTI = ['2026-03-25','2026-03-26','2026-03-27','2026-03-30']

export const DEFAULT_PRESENZE = [
  { data:'2026-03-26', tipo:'ap', oG:7, oP:7-70/60, oA:70/60, nota:'70 min assenza' },
  { data:'2026-03-27', tipo:'ap', oG:4, oP:4-10/60, oA:10/60, nota:'10 min assenza' },
  { data:'2026-03-30', tipo:'p',  oG:8, oP:8,        oA:0,     nota:'' },
]

export const DEFAULT_MODULI = [
  { codice:'UF04', nome:'Tecniche di problem solving', ore:3 },
  { codice:'UF07', nome:'Tecniche di analisi dei dati', ore:4 },
  { codice:'UF12', nome:'Tecniche di project management e gestione della commessa', ore:4 },
  { codice:'UF13', nome:'Comunicazione commerciale', ore:0 },
  { codice:'UF18', nome:'Analisi di benchmarking e di customer satisfaction', ore:0 },
  { codice:'UF19', nome:'Configurazione di prodotto standard, semi-custom e custom', ore:8 },
  { codice:'UF20', nome:'Preventivazione e costificazione di commessa', ore:4 },
  { codice:'UF21', nome:'Calcolo finanziario per la cessione di tecnologia', ore:0 },
  { codice:'UF22', nome:'Laboratorio di tecnologia dei materiali', ore:0 },
]

export const CAL = [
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
]

export const fd  = d => { if(!d) return ''; const [y,m,g]=d.split('-'); return `${g}/${m}/${y}` }
export const fom = ore => { const t=Math.round(ore*60),h=Math.floor(t/60),m=t%60; return h>0&&m>0?`${h}h ${m}min`:h>0?`${h}h`:`${m}min` }

export function ricalcolaModuli(presenze, base) {
  const datePresenti = new Set([...SVOLTI, ...presenze.map(p=>p.data)])
  const orePerUF = {}
  CAL.forEach(g => {
    if (!datePresenti.has(g.data)) return
    g.lez.forEach(l => {
      const match = l.uf && l.uf.match(/^(UF\d+)/i)
      if (!match) return
      const cod = match[1].toUpperCase()
      orePerUF[cod] = (orePerUF[cod]||0) + l.h
    })
  })
  return base.map(m => ({ ...m, ore: orePerUF[m.codice] !== undefined ? orePerUF[m.codice] : m.ore }))
}

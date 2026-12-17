// Local intent classification and evidence retrieval. No question leaves the page.
;(() => {
 const chat = document.querySelector('#chat')
 const ask = document.querySelector('#ask')
 const input = ask.querySelector('input')
 const panel = document.querySelector('#assistant')
 const speakButton = document.querySelector('#talk')
 const skills = [...document.querySelectorAll('#skills .grid div')].map(el=>el.querySelector('h3').textContent+' — '+el.querySelector('p').textContent)
 const intents = {
   identity:['who is khadir','who are you','tell me about yourself','what does he do','where do you live','background education college university student bengaluru','introduce mohammed','what are you studying'],
   skills:['what skills do you have','technical skills','your tech stack','tools and frameworks','what programming languages do you know','abilities experience expertise','list your technologies','are you good at coding'],
   contact:['how can i reach you','how can i get in touch','contact details','hire khadir','are you available for internships','looking for a job','collaborate with you','email address','linkedin profile','open for work'],
   research:['v2x results','how many blocks did the receiver recover','explain the wireless benchmark','what did you learn about neural receivers','research results at 180 km h','what is the accuracy at high speed','6g nvidia sionna project','tell me about buildfest'],
   overview:['show all projects','what have you built','best projects','recommend some work','portfolio highlights','how many repositories','github projects','what can i explore','hello hi hey'],
   controls:['how do i rotate the car','how does this animation work','control wind speed','3d car engine','how was this website made','how to move wheels crankshaft pistons'],
   influences:['who inspires you','your inspiration','why motorsports','favorite driver','mat armstrong hwbt','max verstappen','lando norris']
 }
 const clean = s=>s.toLowerCase().replace(/f\s*1\b|formula (?:1|one)/g,'f1').replace(/machine learning/g,'ml').replace(/artificial intelligence/g,'ai').replace(/racing|races/g,'race').replace(/vision/g,'vision').match(/[a-z0-9]+/g)||[]
 const stop = new Set(clean('a an are can could of the as at to for your you he him that his her khadir mohammed i me about tell show it some what is have has any how does do did with on and please using was in my give which'))
 const words = s=>[...new Set(clean(s).filter(w=>!stop.has(w)).map(w=>w.replace(/s$/,'')))]
 // Multinomial naive Bayes over the portfolio's example questions.
 const training = Object.entries(intents).map(([key,examples])=>{
  const counts=new Map()
  for(const e of examples)for(const w of words(e))counts.set(w,(counts.get(w)||0)+1)
  return {key,counts,size:[...counts.values()].reduce((a,b)=>a+b,0)}
 })
 const vocab = new Set(training.flatMap(x=>[...x.counts.keys()]))
 const documents = projects.map(p=>({p,title:words(p.title),body:words(Object.values(p).slice(0,3).join(' ')+' '+p.language)}))
 function reply(q){
  let tokens=words(q), text=clean(q).join(' ')
  if(/^(who are you|what is jarvis|what can you do)$/.test(text))return ['I’m JARVIS, a local portfolio assistant. I can look up projects, explain the V2X results and help you contact Khadir.']
  if(/^(who is (mohammed )?khadir|tell me about (mohammed )?khadir)/.test(text))tokens.push('background')
  if(/\b(f1|race)\b/.test(text))tokens.push('oracle')
  const matches=documents.map(d=>({...d,score:tokens.reduce((sum,w)=>sum+(d.title.includes(w)?5:d.body.includes(w)?2:0),0)})).filter(d=>d.score>0).sort((a,b)=>b.score-a.score)
  const known=tokens.filter(w=>vocab.has(w))
  const classification=training.map(({key,counts,size})=>({key,score:known.reduce((v,w)=>v+Math.log(((counts.get(w)||0)+.2)/(size+.2*vocab.size)),0)})).sort((a,b)=>b.score-a.score)[0]
  const ref=(i)=>[projects[i].title,projects[i].url]
  const contact=['Khadir is open to internships and collaborations. Email khadirkhadrijk@gmail.com.',['Write an email','mailto:khadirkhadrijk@gmail.com'],['LinkedIn',document.querySelector('address a:last-child').href]]
  if(/\b(contact|hire|internship|linkedin|reach|collaborate)\b/.test(text)||text==='email')return contact
  if(/\b(v2x|sionna|receiver|6g|buildfest)\b/.test(text)||known.length&&classification.key==='research')return ['Khadir tested three receivers on 92,160 simulated blocks. At 180 km/h, linear interpolation had fewer errors overall. The neural receiver decoded 418 of the 480 blocks it missed. Testing a checksum-triggered retry is the next step.',ref(0),['BUILDFEST showcase','https://learnixlabs.in/projects.html?project=1f3c269b-c4b5-497a-be9e-42d6887633ae']]
  const skillsMatch=skills.filter(s=>tokens.some(w=>words(s).includes(w)&&w.length>=3))
  if(/\b(skills|skill|stack|frameworks|languages|tools)\b/.test(text))return [skills.join('\n\n'),['Skills','#skills']]
  if(matches.length && (matches[0].score>=5 || !known.length || tokens.includes('project')&&matches[0].score>2)){
   let best=matches.slice(0,3).filter(d=>d.score>=matches[0].score*.58)
   return [best.map(({p})=>p.title+' — '+p.description).join('\n\n'),...best.map(({p})=>[p.title,p.url])]
  }
  if(skillsMatch.length&&!known.length)return [skillsMatch.join('\n'),['Skills','#skills']]
  if(known.length)switch(classification.key){
   case 'identity':return [document.querySelector('#about p').textContent.replace('I’m','Khadir is').replace('My projects','His projects').replace('I also build','He also builds'),['About','#about']]
   case 'skills':return [skills.join('\n\n'),['Skills','#skills']]
   case 'controls':return ['Wind speed changes the wheels and airflow. Engine opens an animated piston diagram. The airflow is illustrative.', ['Back to the car','#home']]
   case 'contact':return contact
   case 'influences':return ['Khadir draws inspiration from Lando Norris, Mat Armstrong’s rebuilds and Max Verstappen’s racecraft.', ['Garage','#garage']]
   case 'overview':return ['Explore '+projects.length+' projects and '+forks.length+' separate forks. Start with V2X Neural RX for wireless research or F1 Race Oracle for race simulation.',ref(0),ref(1),['All projects','#archive']]
  }
  return ['I don’t have evidence for that in this portfolio. Try a project name, “skills”, or “contact”.']
 }
 let speak=false
 const say=text=>{if(speak){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(text))}}
 speakButton.hidden=!('speechSynthesis' in window)
 speakButton.onclick=()=>{speak=!speak;speakButton.textContent='Read aloud · '+(speak?'on':'off');if(!speak)speechSynthesis.cancel()}
 panel.onclose=()=>window.speechSynthesis?.cancel()
 function message(text,user=false){
  const p=document.createElement('p')
  p.textContent=text
  if(user)p.className='user'
  chat.append(p)
  return p
 }
 function send(q){
  if(!q.trim())return
  message(q,true)
  const [answer,...links]=reply(q)
  const bubble=message(answer)
  for(const [label,href] of links){
   const a=document.createElement('a');a.href=href;a.textContent=label+' ↗'
   a.onclick=()=>panel.close();bubble.append(a)
  }
  chat.scrollTop=chat.scrollHeight;input.value='';input.focus();say(answer)
 }
 ask.onsubmit=e=>{e.preventDefault();send(input.value)}
 document.querySelectorAll('#suggest button').forEach(b=>b.onclick=()=>send(b.textContent))
})()

const CONFIG={whatsapp:"",email:""}; // WhatsApp: só dígitos com DDI+DDD (ex.: 5511999999999). E-mail opcional.
const $=s=>document.querySelector(s),app=$('#app');
const tr=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):sessionStorage.setItem(k,v)}catch(e){return null}};
/* INTRO */
(function(){const w=$('#iw');'VÉRTICE®'.split('').forEach((c,i)=>{const s=document.createElement('span');s.textContent=c;s.style.animationDelay=(.4+i*.12)+'s';w.appendChild(s)});
const it=$('#intro');const end=()=>{it.classList.add('out');tr('vi','1')};
if(tr('vi')){it.style.display='none'}else{setTimeout(end,4200);$('#skip').onclick=end}})();
/* 3D */
(function(){if(!window.THREE)return;const c=$('#gl'),r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=7;
const g=new THREE.Group();sc.add(g);const col=0xff4d2e;
const o=new THREE.Mesh(new THREE.OctahedronGeometry(1.8),new THREE.MeshBasicMaterial({color:col,wireframe:true}));g.add(o);
const i2=new THREE.Mesh(new THREE.IcosahedronGeometry(.9),new THREE.MeshBasicMaterial({color:0xece8e1,wireframe:true,transparent:true,opacity:.5}));g.add(i2);
const ph=[];for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.BoxGeometry(.7,1.4,.06),new THREE.MeshBasicMaterial({color:0xece8e1,transparent:true,opacity:.18}));
m.userData={a:k*2.1,r:3.2};sc.add(m);ph.push(m)}
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const rs=()=>{r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();g.position.x=innerWidth>800?2.4:0};rs();addEventListener('resize',rs);
const red=matchMedia('(prefers-reduced-motion:reduce)').matches;let t=0;
(function a(){t+=.005;if(!red){o.rotation.y=t;o.rotation.x=t*.5;i2.rotation.y=-t*1.5;ph.forEach(m=>{const u=m.userData;m.position.set(g.position.x+Math.cos(t+u.a)*u.r,Math.sin(t*1.2+u.a)*1.4,Math.sin(t+u.a)*1.5);m.rotation.y=t+u.a})}
cam.position.x+=(mx*1.2-cam.position.x)*.05;cam.position.y+=(-my*.8-cam.position.y)*.05;cam.lookAt(0,0,0);r.render(sc,cam);requestAnimationFrame(a)})()})();
/* MENU */
$('#bg').onclick=()=>$('#nv').classList.toggle('open');
/* PAGES */
const cells=(a)=>a.map(x=>`<div class="cell"><small>${x[0]}</small><h3 style="margin-top:14px">${x[1]}</h3><p>${x[2]}</p></div>`).join('');
const PG={
home:()=>`<div class="hero"><div class="k">Estúdio digital · Brasil</div><h1>Seu negócio,<br>em <em>outra</em> dimensão.</h1><p class="l">Criamos sites, lojas virtuais e experiências digitais com direção de arte própria — para marcas que querem ser lembradas, não apenas encontradas.</p><div class="row"><a class="btn" href="#/projetos">Conhecer projetos</a><a class="btn g" href="#/contato">Solicitar orçamento</a></div></div>
<section class="s"><div class="k">Serviços principais</div><h2>Do primeiro clique<br>à <em>venda</em>.</h2><div class="grid g3">${cells([['01','Sites e landing pages','Páginas rápidas, bonitas e pensadas para converter visitantes em clientes.'],['02','E-commerce','Catálogo, carrinho, favoritos e checkout com os meios de pagamento que você já usa.'],['03','Cardápios e agendamentos','Restaurantes, barbearias e academias com pedidos, reservas e WhatsApp integrado.']])}</div></section>
<section class="s"><div class="k">Projetos</div><h2>Cada segmento,<br>um <em>mundo</em>.</h2>${demoGrid()}</section>
<section class="s"><div class="k">Por que ter um site</div><div class="grid g4">${cells([['—','Presença 24 h','Seu negócio aberto para quem pesquisa de madrugada.'],['—','Confiança','Um site sólido reforça a credibilidade antes do primeiro contato.'],['—','Vendas diretas','Pedidos e orçamentos sem depender de plataformas.'],['—','Autonomia','Seus dados, seu domínio, sua marca.']])}</div></section>
<section class="s" style="text-align:center"><h2>Vamos desenhar o seu?</h2><p class="l" style="margin-inline:auto">Conte sobre seu negócio e receba uma proposta sob medida.</p><a class="btn" href="#/contato">Pedir orçamento</a></section>`,
criar:()=>`<section class="s"><div class="k">O que podemos criar</div><h2>Cada negócio,<br>um <em>site próprio</em>.</h2><div class="grid g2">${cells([['Lojas de roupas','E-commerce completo','Catálogo, categorias, carrinho, favoritos, página de produto, promoções e pagamento online.'],['Restaurantes','Cardápio e reservas','Cardápio com fotos, reservas, pedidos, horários, mapa e atalho para WhatsApp.'],['Academias','Matrículas online','Modalidades, planos, grade de horários, professores, galeria e formulário de matrícula.'],['Barbearias','Agendamento','Serviços, preços, equipe, galeria, agenda e localização.'],['Empresas','Institucional','Serviços, portfólio, depoimentos, formulários e contato comercial.'],['Marcas pessoais','Presença autoral','Sites editoriais para quem vende a própria assinatura.']])}</div></section>`,
projetos:()=>`<section class="s"><div class="k">Projetos</div><h2>Nosso <em>portfólio</em>.</h2><p class="l">Moda, gastronomia, streetwear e varejo urbano: cada projeto com direção de arte própria.</p>${demoGrid()}</section>`,
processo:()=>`<section class="s"><div class="k">Nosso processo</div><h2>Do briefing<br>ao <em>ar</em>.</h2><div class="tl">${[['Entendimento do negócio','Ouvimos seu público, concorrentes e objetivos.'],['Planejamento','Estrutura de páginas, conteúdo e funcionalidades.'],['Identidade visual','Tipografia, cores e direção de arte exclusivas.'],['Desenvolvimento','Código limpo, responsivo e rápido.'],['Testes','Revisão em celulares, tablets e computadores.'],['Publicação','Domínio, hospedagem e lançamento.'],['Suporte e manutenção','Quando contratados, acompanhamos a evolução do site.']].map((x,i)=>`<div><small style="color:var(--ac)">0${i+1}</small><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></section>`,
servicos:()=>`<section class="s"><div class="k">Serviços</div><h2>Tudo que seu<br>site <em>precisa</em>.</h2><div class="grid g3">${cells([['01','Desenvolvimento de sites','Sites sob medida, do zero, com a sua cara.'],['02','Landing pages','Uma página, um objetivo: gerar contatos e vendas.'],['03','E-commerce','Loja virtual com carrinho, pagamento e gestão.'],['04','Catálogos digitais','Seus produtos organizados e fáceis de compartilhar.'],['05','Cardápios online','Cardápio atualizável com pedido via WhatsApp.'],['06','Sites institucionais','Apresente sua empresa com credibilidade.'],['07','Design de interfaces','Layouts pensados para usabilidade e marca.'],['08','Responsividade','Composição reorganizada para cada tela.'],['09','Integração com WhatsApp','Botões e mensagens prontas para atendimento.'],['10','Formulários','Validação e retorno claro ao visitante.'],['11','Animações','Movimento com propósito, sem exagero.'],['12','Experiências 3D','Mockups e elementos em Three.js.'],['13','Manutenção','Atualizações, backups e suporte contínuo.']])}</div></section>`,
contato:()=>`<section class="s"><div class="k">Contato e orçamento</div><h2>Conte-nos sobre<br>o <em>seu</em> projeto.</h2>
<form id="cf" novalidate><label>Seu nome<input name="nome" autocomplete="name"><span class="err"></span></label><label>Empresa<input name="empresa"><span class="err"></span></label>
<label>Segmento<select name="seg"><option value="">Selecione</option><option>Moda e roupas</option><option>Restaurante</option><option>Academia</option><option>Barbearia</option><option>Eletrônicos</option><option>Empresa/Serviços</option><option>Marca pessoal</option><option>Outro</option></select><span class="err"></span></label>
<label>Tipo de site<select name="tipo"><option value="">Selecione</option><option>Site institucional</option><option>Landing page</option><option>E-commerce</option><option>Cardápio/Reservas</option><option>Catálogo</option></select><span class="err"></span></label>
<label>E-mail<input name="email" type="email" autocomplete="email"><span class="err"></span></label>
<label>Descrição do projeto<textarea name="desc" rows="4"></textarea><span class="err"></span></label>
<div class="row"><button class="btn" type="submit">Solicitar orçamento</button><button class="btn g" type="button" id="wa">WhatsApp</button></div></form><div id="res"></div></section>`
};
function demoGrid(){return `<div class="grid g4">${Object.keys(D).map(k=>`<a class="demo-card" href="#/demo/${k}" style="--c:${D[k].card}"><i style="background:${D[k].card}"></i><span>${D[k].tag}</span><b style="color:${D[k].ct}">${D[k].name}</b><span>Entrar no site →</span></a>`).join('')}</div>`}
/* PROJETOS */
function demoGrid(){const W=[['Moda e e-commerce','Loja minimalista','#e9e7e3','#111','#555'],['Gastronomia','Cardápio e reservas','#0a0a0a','#c9a35b','#8c8982'],['Streetwear','Marca e lookbook','#141415','#d4d4d4','#8c8982'],['Moda urbana','Loja com promoções','#c8f032','#000','#333']];
return `<div class="grid g4">${W.map(w=>`<a class="demo-card" href="#/contato" style="background:${w[2]}"><i style="background:radial-gradient(circle at 70% 25%,${w[3]}33,transparent 60%)"></i><span style="color:${w[4]}">${w[0]}</span><b style="color:${w[3]}">${w[1]}</b><span style="color:${w[4]}">Quero algo assim →</span></a>`).join('')}</div>`}
/* FORM */
function form(){const f=$('#cf');if(!f)return;const V={nome:v=>v.trim().length<3&&'Informe seu nome.',empresa:v=>!v.trim()&&'Informe a empresa.',seg:v=>!v&&'Escolha um segmento.',tipo:v=>!v&&'Escolha o tipo de site.',email:v=>!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)&&'E-mail inválido.',desc:v=>v.trim().length<15&&'Descreva um pouco mais (mín. 15 caracteres).'};
 const chk=()=>{let ok=true;for(const n in V){const el=f[n],m=V[n](el.value);el.parentNode.querySelector('.err').textContent=m||'';if(m)ok=false}return ok};
 const msg=()=>`Olá! Sou ${f.nome.value} (${f.empresa.value}). Segmento: ${f.seg.value}. Preciso de: ${f.tipo.value}. ${f.desc.value}`;
 f.oninput=e=>{if(e.target.parentNode.querySelector('.err').textContent)chk()};
 f.onsubmit=e=>{e.preventDefault();if(!chk())return;try{const l=JSON.parse(localStorage.getItem('leads')||'[]');l.push({d:new Date().toISOString(),m:msg(),e:f.email.value});localStorage.setItem('leads',JSON.stringify(l))}catch(x){}
  $('#res').innerHTML='<div class="ok"><b>Solicitação registrada!</b><br>Obrigado, '+f.nome.value.split(' ')[0].replace(/[<>&]/g,'')+'. Retornaremos pelo e-mail informado.</div>';
  if(CONFIG.email)location.href=`mailto:${CONFIG.email}?subject=Orçamento&body=${encodeURIComponent(msg())}`;f.reset()};
 $('#wa').onclick=()=>{if(!CONFIG.whatsapp){$('#res').innerHTML='<div class="ok">WhatsApp ainda não configurado. Defina <code>CONFIG.whatsapp</code> no código com DDI+DDD+número.</div>';return}
  if(!chk())return;window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg())}`,'_blank')}}
/* ROUTER */
function route(){const p=(location.hash||'#/home').split('/').slice(1);scrollTo(0,0);$('#nv').classList.remove('open');
 document.querySelectorAll('nav.v a').forEach(a=>a.classList.toggle('on',a.hash==='#/'+p[0]));
 app.innerHTML=(PG[p[0]]||PG.home)();form();
 const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.4});document.querySelectorAll('.tl div').forEach(d=>io.observe(d))}
addEventListener('hashchange',route);route();

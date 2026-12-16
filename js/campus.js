(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var KEY="csc_v1";
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{read:[],quiz:{},qs:[]}}catch(e){return{read:[],quiz:{},qs:[]}}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
function toast(m){var t=$("#toast");if(!t)return;t.textContent=m;t.className="show";setTimeout(function(){t.className=""},2600)}
var MODS={reproduction:"Santé de la reproduction",vbg:"Violences basées sur le genre","sante-mentale":"Santé mentale",addictions:"Addictions","responsabilite-etudiante":"Responsabilité de l’étudiant"};
var AIDE={urgence:"À renseigner par l’administration (numéro d’urgence du campus ou du centre de santé)",cs:"Centre de santé le plus proche / infirmerie universitaire",mental:"Service santé mentale du CHR de Dosso",niamey:"Pavillon E et service d’addictologie, Hôpital National de Niamey"};
var QUIZ=[
["reproduction","Quelle méthode protège aussi contre les IST et le VIH ?",["La pilule","Le préservatif","Le DIU","L’implant"],1],
["reproduction","Une personne sans symptôme peut-elle avoir une IST ?",["Non, jamais","Oui, c’est possible","Seulement les femmes"],1],
["reproduction","Durée maximale généralement indiquée pour un tampon :",["2 heures","8 heures","24 heures"],1],
["vbg","Cause la plus profonde des VBG :",["Les inégalités de pouvoir entre les sexes","Le hasard","La pauvreté uniquement"],0],
["vbg","Diffuser sans accord des photos intimes relève de :",["La plaisanterie","La violence numérique","L’hygiène"],1],
["sante-mentale","La santé mentale, c’est :",["Seulement l’absence de maladie","Un état de bien-être permettant de faire face aux difficultés","Un luxe"],1],
["sante-mentale","Les troubles mentaux peuvent-ils se soigner ?",["Jamais","Oui, la guérison est possible","Seulement par la sorcellerie"],1],
["sante-mentale","Quel est un des piliers de l’hygiène mentale ?",["Le sommeil","Veiller toute la nuit","L’isolement"],0],
["addictions","Le tramadol fait partie :",["Des opioïdes","Des stimulants","Des vitamines"],0],
["addictions","Le sevrage de l’alcool ou des benzodiazépines doit être :",["Brutal et solitaire","Médicalement encadré","Ignoré"],1],
["addictions","La prévention primaire vise à :",["Éviter l’apparition des addictions","Traiter les rechutes","Punir"],0],
["responsabilite-etudiante","Verre cassé au laboratoire :",["Le ramasser à mains nues","Sécuriser à distance et prévenir l’enseignant","L’ignorer"],1],
["responsabilite-etudiante","Après un passage aux toilettes :",["Se laver les mains au savon","Rien de particulier","Se rincer le visage"],0],
["responsabilite-etudiante","Une poubelle déborde :",["On ajoute des déchets à côté","On prévient le responsable et on utilise un autre point de collecte","On la brûle"],1]];
var SC=[
{t:"Une amie vous confie qu’on la menace de diffuser ses photos intimes.",o:[["Lui dire que c’est sa faute",0,"Culpabiliser aggrave la détresse."],["L’écouter sans juger, respecter la confidentialité et l’orienter vers un service de santé ou d’écoute",1,"Bonne réponse : écoute, respect, orientation."],["En parler à toute la classe",0,"Brise la confidentialité."]]},
{t:"Un camarade s’isole, manque les cours et ses résultats chutent.",o:[["Se moquer de lui",0,"La moquerie renforce l’isolement."],["Lui parler avec bienveillance et l’encourager à consulter un service de santé mentale",1,"Ce sont des signes d’alerte : l’écoute et l’orientation aident."],["Ne rien faire",0,"Mieux vaut offrir un soutien."]]},
{t:"Une étudiante a des douleurs menstruelles très intenses et se sent faible.",o:[["Lui dire que c’est normal",0,"Des douleurs intenses ou un malaise justifient un avis de santé."],["L’orienter vers l’infirmerie ou un centre de santé",1,"Bonne réponse."],["Lui conseiller d’attendre un mois",0,"Il ne faut pas attendre."]]}];
var ORI={ist:["IST, VIH ou hépatites (symptômes ou prise de risque)","Rendez-vous dans une structure de santé pour un dépistage volontaire et confidentiel. Traitement et conseil selon les protocoles nationaux. "+AIDE.cs],
grossesse:["Rapport non protégé ou retard de règles","Contraception d’urgence le plus tôt possible (pilule d’urgence ou DIU au cuivre), puis consultation. "+AIDE.cs],
menstru:["Douleurs, saignements abondants, fièvre, pertes inhabituelles","Demander un avis de santé. Pour un tampon : fièvre soudaine, vomissements, éruption ou malaise = évaluation urgente."],
violence:["Violence ou harcèlement (y compris en ligne)","Parler à une personne de confiance, se mettre en sécurité, consulter un service de santé. Vous n’êtes pas responsable de ce qui vous arrive."],
mental:["Tristesse persistante, anxiété, perte de motivation","Parler à un proche ou à un professionnel. "+AIDE.mental+" ; "+AIDE.niamey+"."],
addiction:["Difficulté à contrôler une consommation ou un comportement","Écoute sans jugement, puis orientation vers un service spécialisé. "+AIDE.niamey+"."],
urgence:["Perte de conscience, difficultés respiratoires, convulsions, intoxication grave","Urgences immédiatement. "+AIDE.urgence]};
var FICHES=[["IST, VIH et hépatites","reproduction"],["Hygiène menstruelle","reproduction"],["Abstinence","reproduction"],["Contraception","reproduction"],["Types de VBG et conséquences","vbg"],["Signes d’alerte en santé mentale","sante-mentale"],["Mythes et réalités","sante-mentale"],["Substances psychoactives","addictions"],["Réseaux sociaux et jeux","addictions"],["Prévention des addictions","addictions"],["Hygiène et assainissement","responsabilite-etudiante"],["Conduite face à une situation de danger","responsabilite-etudiante"]];
var D=load(),P=document.body.getAttribute("data-page"),M=document.body.getAttribute("data-mod");
var b=$("#burger"),m=$("#menu");if(b)b.onclick=function(){var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o)};
var tp=$("#top");if(tp){window.addEventListener("scroll",function(){tp.style.display=scrollY>400?"block":"none"});tp.onclick=function(){scrollTo({top:0,behavior:"smooth"})}}
$$(".menu a").forEach(function(a){if(location.pathname.split("/").pop()==a.getAttribute("href").split("/").pop().split("#")[0])a.classList.add("on")});
if(M){var bt=$("#done");function st(){var r=D.read.indexOf(M)>-1;bt.textContent=r?"✓ Module terminé":"Marquer ce module comme terminé"}st();bt.onclick=function(){if(D.read.indexOf(M)<0)D.read.push(M);save(D);st();toast("Progression enregistrée")}}
if(P=="quiz"){var i=0,sc={},box=$("#quiz");function q(){if(i>=QUIZ.length){var t=0,n=0;for(var k in sc){t+=sc[k];n++}D.quiz=sc;save(D);box.innerHTML="<h2>Terminé : "+t+" / "+QUIZ.length+"</h2><p>Votre score est enregistré dans le tableau de bord.</p><a class='btn v' href='dashboard.html'>Voir ma progression</a> <button class='btn o' onclick='location.reload()'>Recommencer</button>";return}
var x=QUIZ[i];box.innerHTML="<p class='tag'>"+MODS[x[0]]+" · "+(i+1)+"/"+QUIZ.length+"</p><h3>"+x[1]+"</h3>"+x[2].map(function(o,j){return"<button class='opt' data-j='"+j+"'>"+o+"</button>"}).join("")+"<p id='fb'></p>";
$$(".opt",box).forEach(function(e){e.onclick=function(){var j=+e.dataset.j,ok=j==x[3];$$(".opt",box).forEach(function(o){o.disabled=true;if(+o.dataset.j==x[3])o.classList.add("ok")});if(!ok)e.classList.add("ko");else sc[x[0]]=(sc[x[0]]||0)+1;$("#fb").innerHTML=(ok?"✅ Bonne réponse.":"❌ Ce n’est pas la bonne réponse.")+" <button class='btn o' id='nx'>Suivant</button>";$("#nx").onclick=function(){i++;q()}}})}q()}
if(P=="scenarios"){var sb=$("#sc");sb.innerHTML=SC.map(function(s,k){return"<div class='card' style='margin:12px 0'><h3>Situation "+(k+1)+"</h3><p>"+s.t+"</p>"+s.o.map(function(o,j){return"<button class='opt' data-k='"+k+"' data-j='"+j+"'>"+o[0]+"</button>"}).join("")+"<p class='fb' id='f"+k+"'></p></div>"}).join("");
$$(".opt",sb).forEach(function(e){e.onclick=function(){var o=SC[+e.dataset.k].o[+e.dataset.j];e.classList.add(o[1]?"ok":"ko");$("#f"+e.dataset.k).textContent=o[2]}})}
if(P=="orientation"){var s=$("#sel"),r=$("#res");s.innerHTML="<option value=''>Choisir une situation…</option>"+Object.keys(ORI).map(function(k){return"<option value='"+k+"'>"+ORI[k][0]+"</option>"}).join("");s.onchange=function(){var v=ORI[s.value];r.innerHTML=v?"<div class='"+(s.value=="urgence"?"warn":"calm")+"'><b>"+v[0]+"</b><br>"+v[1]+"</div>":""}}
if(P=="ressources"){var L=$("#list"),F=$("#fil");function rd(t){L.innerHTML=FICHES.filter(function(f){return!t||f[1]==t}).map(function(f){return"<div class='card'><h3>"+f[0]+"</h3><span class='tag'>"+MODS[f[1]]+"</span><br><a class='btn o' style='margin-top:8px' href='"+f[1]+".html'>Lire</a></div>"}).join("")}
F.innerHTML="<button class='btn v' data-t=''>Tout</button>"+Object.keys(MODS).map(function(k){return"<button class='btn o' data-t='"+k+"'>"+MODS[k]+"</button>"}).join("");$$("button",F).forEach(function(e){e.onclick=function(){rd(e.dataset.t)}});rd("")}
if(P=="questions"){var f=$("#qf");f.onsubmit=function(e){e.preventDefault();var v=$("#qt").value.trim();if(!v)return;D.qs.push({c:$("#qc").value,t:v,d:new Date().toISOString()});save(D);f.reset();$("#qok").style.display="block";toast("Question enregistrée")}}
if(P=="dashboard"){var n=D.read.length,t=Object.keys(MODS).length,sum=0;for(var k in D.quiz)sum+=D.quiz[k];$("#dash").innerHTML="<div class='grid'><div class='card'><h3>Modules terminés</h3><p><b>"+n+" / "+t+"</b></p><div class='bar'><i style='width:"+(100*n/t)+"%'></i></div></div><div class='card'><h3>Dernier score du quiz</h3><p><b>"+sum+" / "+QUIZ.length+"</b></p><div class='bar'><i style='width:"+(100*sum/QUIZ.length)+"%'></i></div></div></div><div class='card' style='margin-top:16px'><h3>Détail par module</h3>"+Object.keys(MODS).map(function(k){var tot=QUIZ.filter(function(x){return x[0]==k}).length;return"<p>"+(D.read.indexOf(k)>-1?"✅":"⬜")+" "+MODS[k]+" — quiz : "+(D.quiz[k]||0)+"/"+tot+"</p>"}).join("")+"</div>";$("#rst").onclick=function(){if(confirm("Effacer votre progression ?")){localStorage.removeItem(KEY);location.reload()}}}
if(P=="aide"){$("#aide").innerHTML=Object.keys(AIDE).map(function(k){return"<li>"+AIDE[k]+"</li>"}).join("")}
})();
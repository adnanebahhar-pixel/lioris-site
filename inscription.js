// Inscription du parent au diagnostic, squelette. Le diagnostic vient de ?pack=...
(function(){
var D=window.DIAG, L=window.LIO, app=document.getElementById('app');
var Q=location.search,MOI=/[?&]qui=moi/.test(Q),SUITE=((Q.match(/[?&]suite=([\w,-]+)/)||[])[1]||'').split(',').filter(function(k){return k&&window.DIAGS[k]&&k!==window.PACK;});
var PACKS=[window.PACK].concat(SUITE),NOMS=PACKS.map(function(k){return window.DIAGS[k].titre;});
var plusieurs=PACKS.length>1,dureeTxt=plusieurs?'un par matière':'environ '+L.esc(D.duree);
// Prepa (decision d'ad du 2026-11-26) : on ne prend que certaines classes, matiere par matiere (data/filieres-prepa.js). Le formulaire demande
// la classe precise et refuse proprement, avant toute inscription, une classe hors champ pour l'un des tests choisis.
var P=window.LIO_PREPA,PREPA=!!P&&PACKS.every(function(k){return /-prepa$/.test(k)&&!!P.oui[window.DIAGS[k].matiere];});
function champPrepa(){var o=function(an){return P.classes.filter(function(c){return c[2]===an;}).map(function(c){return '<option value="'+L.esc(c[0])+'">'+L.esc(c[1])+'</option>';}).join('');};
 return '<label for="fp">'+(MOI?'Votre classe':'Sa classe')+'</label><select id="fp" required><option value="">Choisir</option><option value="T">Terminale, '+(MOI?'je vise':'il vise')+' la prépa</option><optgroup label="Première année et ATS">'+o(1)+'</optgroup><optgroup label="Deuxième année">'+o(2)+'</optgroup></select>'+
  '<div id="fv-z" hidden><label for="fv">La classe visée</label><select id="fv"><option value="">Choisir</option>'+o(1)+'</select></div>'+
  '<div id="fm-z" hidden><label for="fm">Le moment de l\'année</label><select id="fm"><option value="debut">Début d\'année (avant la Toussaint)</option><option value="cours">En cours d\'année</option></select></div>'+
  '<p class="t-note" id="fmsg" role="status" aria-live="polite" hidden></p>';}
// Ce que la classe choisie donne : le texte garde avec l'inscription, la filiere, et si chaque test choisi est pris.
function choixPrepa(){var a=v('fp'),vise=a==='T',court=vise?v('fv'):a,c=P.classes.filter(function(x){return x[0]===court;})[0];if(!c)return null;
 var moment=c[2]===1&&!vise?v('fm'):'',avance=(c[2]===2||moment==='cours');
 return {c:c,avance:avance,texte:vise?'Terminale · vise '+c[0]:(c[2]===2?c[0]:c[0]+' · '+(moment==='cours'?'en cours d\'année':'début d\'année')),
  refus:PACKS.filter(function(k){return !P.prise(window.DIAGS[k].matiere,c[3]);}),autres:Object.keys(P.oui).filter(function(m){return P.prise(m,c[3]);})};}
// Le parcours du test : debut (acquis de terminale) ou suite (premier semestre), selon le moment. Un test a un seul parcours : celui-la.
function niveauPrepa(G,avance){return G.classes[avance?G.classes.length-1:0][1];}
function majPrepa(){var a=v('fp'),ch=choixPrepa(),m=document.getElementById('fmsg'),b=document.querySelector('#f button[type=submit]');
 document.getElementById('fv-z').hidden=a!=='T';document.getElementById('fv').required=a==='T';
 var deux=PACKS.some(function(k){var G=window.DIAGS[k];return niveauPrepa(G,false)!==niveauPrepa(G,true);});
 document.getElementById('fm-z').hidden=!(deux&&ch&&ch.c[2]===1&&a!=='T');
 if(ch&&ch.refus.length){var noms=ch.refus.map(function(k){return P.noms[window.DIAGS[k].matiere];}),pris=ch.autres.filter(function(x){return noms.indexOf(x)<0;});
  m.innerHTML='Nous ne donnons pas de cours de '+L.esc(noms.join(' ni de '))+' en '+L.esc(ch.c[1])+'. '+(pris.length?'Dans cette classe, nous prenons : '+pris.map(function(x){return '<a href="inscription.html?pack='+x+'-prepa'+(MOI?'&qui=moi':'')+'">'+L.esc(P.noms[x])+'</a>';}).join(', ')+'.':'Nous ne prenons pas cette classe pour l\'instant. <a href="index.html">Revenir à l\'accueil</a>.');
  m.hidden=false;b.disabled=true;}
 else{m.hidden=true;m.textContent='';b.disabled=false;}}
// Apres le bac, l'eleve est souvent majeur : son accord compte, celui du parent ne suffit plus.
var SUP=PACKS.some(function(k){return /-(prepa|bts|superieur)$/.test(k);});
var h='<header class="t-couv"><p class="etiquette">Gratuit. Sans carte bancaire. Aucune obligation.</p><h1 class="t-titre moyen">'+(MOI?'Recevez la carte de vos erreurs.':'Recevez la carte de ses erreurs.')+'</h1></header>'+
 '<p class="t-note" style="margin:0 0 32px">'+NOMS.map(L.esc).join(' · ')+'</p>'+
 '<p class="lead">'+(MOI?'Vous passez '+(plusieurs?'les tests, ':'le test, ')+dureeTxt+'. Un professeur vous explique la carte en visio, en 30 minutes. S\'il vous faut le programme, le professeur vous le propose. Vous décidez.'
   :'Votre enfant passe '+(plusieurs?'les tests, ':'le test, ')+dureeTxt+'. Un professeur vous explique la carte en visio, en 30 minutes. S\'il a besoin du programme, le professeur vous le propose. Vous décidez.')+'</p>'+
 // L'appareil est dit des le premier ecran (audit du 2026-12-16) : beaucoup de parents s'inscrivent depuis leur telephone.
 '<p class="t-note" style="margin:0 0 32px"><b>'+(plusieurs?'Les tests se passent':'Le test se passe')+' sur un ordinateur ou une tablette.</b> Vous êtes sur téléphone ? Inscrivez-vous maintenant, le lien arrive par email.</p>'+
 '<p class="small t-etape">Étape 1 sur 3 : vos coordonnées.</p>'+
 '<form id="f" class="t-form"><label for="pp">Votre prénom</label><input id="pp" type="text" required autocomplete="given-name" maxlength="40" pattern="[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ \'’.\\-]{0,39}" title="Des lettres seulement, 40 au plus">'+
 '<label for="em">Votre email</label><input id="em" type="email" required autocomplete="email">'+
 '<label for="tel">Votre téléphone <span class="facultatif">(facultatif)</span></label><input id="tel" type="tel" autocomplete="tel" maxlength="20" pattern="[0-9+ ().\\-]{6,20}" title="Des chiffres, 6 à 20 caractères" aria-describedby="tel-aide"><p class="small" id="tel-aide" style="margin:8px 0 0">Il sert à vous écrire par messagerie au sujet du test, et à vous appeler si vous cochez la case ci-dessous.</p>'+
 // Case « rappel » (decision d'ad du 2026-12-24) : depuis le 11 aout 2026, appeler un particulier pour vendre demande son accord d'abord. Elle dit qui appelle,
 // pour quoi, combien de temps (12 mois au plus) et comment changer d'avis. Facultative, jamais cochee d'avance. La reponse part dans familles.accepte_contact.
 '<label class="check"><input type="checkbox" id="c2"><span>J\'accepte que Lioris me rappelle à ce numéro, au sujet '+(plusieurs?'de ces tests':'de ce test')+' et de ses cours particuliers, pendant 12 mois au plus. Je peux retirer cet accord à tout moment, par email ou au téléphone. <span class="facultatif">(facultatif)</span></span></label>'+
 (MOI?'':'<label for="pe">Prénom de votre enfant</label><input id="pe" type="text" required maxlength="40" pattern="[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ \'’.\\-]{0,39}" title="Des lettres seulement, 40 au plus">')+
 (PREPA?champPrepa():'<label for="cl">'+(MOI?'Votre classe':'Sa classe')+'</label><select id="cl" required><option value="">Choisir</option>'+D.classes.map(function(c){return '<option value="'+c[1]+'">'+L.esc(c[0])+'</option>';}).join('')+'</select>')+
 '<label class="check"><input type="checkbox" id="c1" required><span>'+(MOI?'J\'ai 18 ans ou plus, et j\'accepte que mes réponses soient utilisées pour préparer le rendez-vous. Si vous avez moins de 18 ans, c\'est à votre parent de remplir ce formulaire. ':SUP?'Je suis le parent de l\'élève, ou son représentant légal s\'il est mineur. S\'il est majeur, il est d\'accord pour passer '+(plusieurs?'ces tests':'ce test')+' et pour que j\'en voie les résultats. J\'accepte que ses réponses soient utilisées pour préparer le rendez-vous. ':'Je suis le parent ou le représentant légal de l\'élève, et j\'accepte que ses réponses soient utilisées pour préparer le rendez-vous. ')+'<a href="confidentialite.html" target="_blank" rel="noopener">Lire la politique de confidentialité</a>.</span></label>'+
 '<p class="small" style="margin-top:10px">Nous vous écrivons au sujet '+(plusieurs?'de ces tests':'de ce test')+' par email, et au besoin par messagerie. Si vous ne donnez pas suite : un email, et un appel si vous avez coché la case, pas plus. Vous pouvez demander l\'arrêt à tout moment à contact@lioris.fr.</p>'+
 '<p class="t-go"><button class="btn" type="submit">Continuer : choisir le créneau</button></p>'+
 '<p class="t-note" id="envoi" role="alert" hidden></p>'+
 '<p class="small" style="margin-top:12px">Ensuite : le créneau du rendez-vous, puis '+(plusieurs?'les tests':'le test')+'.</p></form>';
app.innerHTML=h;
var AGENDA='https://cal.com/lioris/rendez-vous-de-resultats',CRENEAU='à choisir dans l\'agenda',EMAIL='',PARENT='',ETAPE='lioris_etape_'+window.PACK;
function v(i){var e=document.getElementById(i);return e?e.value:'';}
if(PREPA){['fp','fv','fm'].forEach(function(i){document.getElementById(i).addEventListener('change',majPrepa);});}
// Accepter d'etre rappele sans donner de numero ne sert a rien : la case cochee rend le numero obligatoire.
document.getElementById('c2').addEventListener('change',function(){document.getElementById('tel').required=this.checked;});
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();
 var CH=PREPA?choixPrepa():null;if(PREPA&&(!CH||CH.refus.length)){majPrepa();return;}
 var cl=document.getElementById('cl'),classe=PREPA?CH.texte:cl.options[cl.selectedIndex].text,eleve=MOI?v('pp'):v('pe'),nivP=PREPA?niveauPrepa(D,CH.avance):v('cl');
 // Une fiche d'inscription par test, pour que chaque test retrouve le prenom et la classe. Le code de niveau depend du test : on le retrouve par le nom de la classe.
 PACKS.forEach(function(k){var G=window.DIAGS[k],mot=classe.split(/[ ,]/)[0],c=PREPA?[classe,niveauPrepa(G,CH.avance)]:(k===window.PACK)?[classe,v('cl')]:(G.classes.filter(function(x){return x[0]===classe;})[0]||G.classes.filter(function(x){return x[0].split(/[ ,]/)[0]===mot;})[0]||[classe,null]);
  try{localStorage.setItem('lioris_inscription_'+k,JSON.stringify({parent:v('pp'),email:v('em'),tel:v('tel'),eleve:eleve,niveau:c[1],classe:classe,creneau:CRENEAU,contact:document.getElementById('c2').checked,qui:MOI?'moi':'enfant',date:new Date().toISOString()}));}catch(e){}});
 try{sessionStorage.setItem('lioris_file',JSON.stringify(SUITE));}catch(e){}
 EMAIL=v('em');PARENT=v('pp');
 // Audit du 2026-12-14, rang 1 : on attend la reponse de la base avant d'afficher l'ecran suivant. Si elle refuse ou ne repond pas, le parent
 // reste sur le formulaire, ses saisies gardees, avec un message vrai. Sans base branchee (essais), on avance comme avant.
 var B=document.querySelector('#f button[type=submit]'),M=document.getElementById('envoi'),libelle=B.textContent;
 B.disabled=true;B.textContent='Envoi en cours';M.hidden=true;
 if(window.CRM)window.CRM.inscription({parent:v('pp'),email:v('em'),tel:v('tel'),eleve:eleve,niveau:nivP,classe:classe,creneau:CRENEAU,contact:document.getElementById('c2').checked,accord:document.getElementById('c1').checked,packs:PACKS,qui:MOI?'moi':'enfant',origine:'site'});
 var base=!!(window.CRM&&window.CRM.enLigne&&window.CRM.enLigne()),att=(window.CRM&&window.CRM.attente)||Promise.resolve(null);
 Promise.race([att,new Promise(function(r){setTimeout(function(){r(null);},15000);})]).then(function(j){
  if(base&&!j){B.disabled=false;B.textContent=libelle;M.innerHTML='<b>L\'inscription n\'est pas partie.</b> Vérifiez votre connexion, puis appuyez de nouveau sur le bouton. Si cela continue, écrivez à contact@lioris.fr.';M.hidden=false;return;}
  try{sessionStorage.setItem(ETAPE,'2');}catch(e){}
  if(window.lioTrace)window.lioTrace('Lead',v('em'));   // inscription envoyee : dit a Meta, seulement si le visiteur a accepte le traceur
  ecranCreneau();});});
// Etape 2 : le creneau du rendez-vous, choisi dans l'agenda Cal.com. Depuis le 2026-12-14 (ok d'ad), le prenom et l'email du parent sont passes a l'agenda
// pour le preremplir : plus de double saisie, et la meme adresse des deux cotes. La politique de confidentialite le dit.
// Une seule demande par ecran (audit du 2026-12-14) : l'ecran 2 ne parle que du creneau, l'ecran 3 que du test.
// Constat du 2026-11-26 (essai d'ad) : l'email du lien est arrive dans les indesirables, et l'agenda a recu une autre adresse que l'inscription.
function ecranCreneau(){
 app.innerHTML='<header class="t-couv"><p class="etiquette">Inscription enregistrée. Étape 2 sur 3.</p><h1 class="t-titre moyen" tabindex="-1">Choisissez le créneau du rendez-vous</h1></header>'+
  '<p class="lead">'+(MOI?'Un professeur vous explique vos résultats en visio, en 30 minutes. ':'Un professeur vous explique les résultats de votre enfant en visio, en 30 minutes. ')+'Prenez un créneau qui laisse le temps de passer '+(plusieurs?'les tests':'le test')+' avant.</p>'+
  '<p class="t-note" style="margin-bottom:32px">Votre prénom et votre email sont déjà remplis dans l\'agenda. Gardez la même adresse : <b>'+L.esc(EMAIL)+'</b>. Elle relie le rendez-vous à votre inscription.</p>'+
  '<iframe class="agenda" title="Choisir le créneau du rendez-vous" src="'+AGENDA+'?theme=light&name='+encodeURIComponent(PARENT)+'&email='+encodeURIComponent(EMAIL)+'"></iframe>'+
  '<p class="small">L\'agenda ne s\'affiche pas ? <a href="'+AGENDA+'" target="_blank" rel="noopener">Ouvrez-le dans un nouvel onglet</a>. Vous pourrez déplacer ce créneau depuis l\'email de confirmation.</p>'+
  '<p class="t-go"><button class="btn" type="button" id="suite">Continuer vers '+(plusieurs?'les tests':'le test')+'</button></p>'+
  '<p class="small">Vous pouvez aussi '+(plusieurs?'passer les tests':'passer le test')+' d\'abord et réserver ensuite.</p>'+
  '<p class="small" style="margin-top:24px">Le lien '+(plusieurs?'des tests':'du test')+' part aussi à votre adresse email. S\'il n\'arrive pas, regardez le dossier « Indésirables » ou « Spam ».</p>';
 document.getElementById('suite').addEventListener('click',function(){try{sessionStorage.setItem(ETAPE,'3');}catch(e){}ecranTest();});arrive('Créneau du rendez-vous');}
function ecranTest(){
 app.innerHTML='<header class="t-couv"><p class="etiquette">Étape 3 sur 3.</p><h1 class="t-titre moyen" tabindex="-1">'+(plusieurs?'Passez au premier test':'Passez au test')+'</h1></header>'+
  '<p class="lead">'+(plusieurs?'Un test par matière. ':'Le test dure '+dureeTxt+'. ')+(MOI?'Vous pouvez le passer maintenant, ou plus tard depuis le lien reçu par email.':'Votre enfant peut le passer maintenant, ou plus tard depuis le lien reçu par email.')+'</p>'+
  '<p class="t-note" style="margin:0 0 32px"><b>Prenez un ordinateur ou une tablette.</b> Vous êtes sur téléphone ? Ouvrez plutôt le lien reçu par email sur l\'un des deux.</p>'+
  '<p class="t-go" style="margin-top:0"><a class="btn" href="test.html?pack='+window.PACK+'">'+(plusieurs?'Passer au premier test':'Passer au test')+'</a></p>'+
  '<p class="t-note">Le lien '+(plusieurs?'des tests':'du test')+' part à <b>'+L.esc(EMAIL)+'</b>. S\'il n\'est pas dans votre boîte de réception, ouvrez le dossier « Indésirables » ou « Spam », puis cliquez sur « Non spam ».</p>'+
  '<p class="small" style="margin-top:32px"><button type="button" class="lien" id="retour">Revenir à l\'agenda</button></p>';
 document.getElementById('retour').addEventListener('click',function(){try{sessionStorage.setItem(ETAPE,'2');}catch(e){}ecranCreneau();});arrive('Passer au test');}
// A chaque ecran : haut de page, titre d'onglet a jour, et le titre de l'ecran recoit le focus pour les lecteurs d'ecran (audit, rang 12).
function arrive(t){document.title=t+' | Lioris';window.scrollTo(0,0);var h1=app.querySelector('h1');if(h1)h1.focus({preventScroll:true});}
// Retour sur la page apres l'inscription (retour arriere, rechargement) : on rouvre l'ecran ou le parent en etait, au lieu d'un formulaire vide
// qui creerait une deuxieme fiche (audit, rang 2). La fiche gardee dans le navigateur dit que l'inscription a bien eu lieu.
(function(){var e=null,g=null;try{e=sessionStorage.getItem(ETAPE);g=JSON.parse(localStorage.getItem('lioris_inscription_'+window.PACK)||'null');}catch(x){}
 if((e==='2'||e==='3')&&g&&g.email){EMAIL=g.email;PARENT=g.parent||'';if(e==='3')ecranTest();else ecranCreneau();}})();
})();

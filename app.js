const $=s=>document.querySelector(s), fmt=n=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"});
const P=id=>PRODUCTS.find(p=>p.id===id);
let cart=[],lastOrder=null,removedCartItems=0;
try{const savedCart=JSON.parse(localStorage.getItem("mbx-cart")||"[]");cart=savedCart.filter(i=>{const p=P(i.id);return p&&(!p.pricesByLength||p.pricesByLength[i.len]!==undefined)});removedCartItems=savedCart.length-cart.length}catch(e){cart=[]}
const save=()=>{try{localStorage.setItem("mbx-cart",JSON.stringify(cart))}catch(e){}};
const priceFor=(p,len)=>p.pricesByLength?p.pricesByLength[len]:p.price;
const priceLabel=(p,len)=>`${fmt(priceFor(p,len))}${p.pricesByLength?" la boule":""}`;
const startingPrice=p=>p.pricesByLength?Math.min(...Object.values(p.pricesByLength)):p.price;
const total=()=>cart.reduce((s,i)=>s+priceFor(P(i.id),i.len)*i.qty,0);
const wa=txt=>`https://wa.me/${CONFIG.whatsapp}${txt?"?text="+encodeURIComponent(txt):""}`;
const orderWhatsAppMessage=o=>`Bonjour, le paiement de ma commande ${o.id} a bien été effectué et confirmé par PayPal.\n\n- Produits : ${o.items.map(i=>`${i.qty} × ${P(i.id).name} (${i.len}, ${i.tex}, ${i.color||"couleur non précisée"})`).join(", ")}\n- Montant total : ${fmt(o.total)}\n\nMerci !`;
const slot=(t,cls="")=>`<div class="ph ${cls}">${t}</div>`;
const photoSlot=(src,alt,cls="")=>`<div class="ph photo ${cls}"><img src="${src}" alt="${alt}"></div>`;
const img=(p,t)=>p.photo?photoSlot(p.photo,p.name):slot(t||"Photo à venir");
function toast(m,showCartLink=false){const t=$("#toast");t.textContent=m;if(showCartLink){const link=document.createElement("a");link.href="#panier";link.className="btn toast-cart";link.textContent="Voir le panier";t.appendChild(document.createTextNode(" "));t.appendChild(link)}t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),showCartLink?5000:1800)}
function add(id,len,tex,color,qty=1){const k=cart.find(i=>i.id===id&&i.len===len&&i.tex===tex&&i.color===color);k?k.qty+=qty:cart.push({id,len,tex,color,qty});save();upd();toast("Ajouté au panier",true)}
function upd(){$("#count").textContent=cart.reduce((s,i)=>s+i.qty,0)}

const card=p=>`<article class="card"><a href="#produit-${p.id}" style="text-decoration:none">${img(p)}</a><div class="in"><h3>${p.name}</h3><div>${p.desc}</div><div class="price">À partir de ${fmt(startingPrice(p))}${p.pricesByLength?" la boule":""}</div><a class="btn" href="#produit-${p.id}">Choisir les options</a></div></article>`;

const views={
accueil:()=>`
<div class="hero"><div class="wrap"><div class="intro" style="padding-bottom:20px"><h1>${CONFIG.brand}</h1><p>Mèches et extensions de cheveux, du lisse au curly. Choisissez votre texture, votre longueur, et commandez en quelques clics.</p><p><a class="btn alt" href="#boutique">Découvrir nos collections</a></p></div>${photoSlot(PHOTOS.model,"Modèle MBX Hair","portrait")}</div><div class="leo-strip"></div></div>
<section><div class="wrap"><h2>Produits populaires</h2><div class="grid">${PRODUCTS.slice(0,4).map(card).join("")}</div></div></section>
<hr class="sep">
<section><div class="wrap"><h2>Choisissez votre texture</h2><div class="tex">${Object.entries(CATS).slice(0,4).map(([k,v])=>`<a href="#boutique-${k}">${v}<small>Voir la collection</small></a>`).join("")}</div></div></section>
<section style="background:var(--card)"><div class="wrap two"><div><h2>La qualité avant tout</h2><ul class="pts"><li><b>Douceur.</b> Des mèches agréables à coiffer et à porter.</li><li><b>Tenue.</b> Une texture qui garde sa forme.</li><li><b>Choix.</b> Plusieurs longueurs et textures pour chaque collection.</li></ul><p class="note">Textes provisoires : remplacez-les par vos engagements qualité.</p></div>${photoSlot(PHOTOS.quality,"Modèle de la collection MBX Hair","portrait")}</div></section>
<section><div class="wrap"><h2>Sur Instagram</h2><div class="insta">${[PHOTOS.cover,PHOTOS.blonde,PHOTOS.wavy,PHOTOS.lace,PHOTOS.curly,PHOTOS.tools].map((src,i)=>photoSlot(src,`Photo de la collection ${i+1}`)).join("")}</div><a class="btn" id="igBtn" target="_blank" rel="noopener">Nous suivre sur Instagram</a> <a class="btn alt" target="_blank" rel="noopener" href="${wa()}">Écrire sur WhatsApp</a></div></section>`,

boutique:(arg)=>{const list=arg&&CATS[arg]?PRODUCTS.filter(p=>p.cat===arg):PRODUCTS;
return `<section style="background:var(--brown);color:var(--on-choc)"><div class="wrap"><h1 style="font-size:2.6rem">${arg&&CATS[arg]?CATS[arg]:"Boutique"}</h1><nav class="tabs" aria-label="Catégories"><a href="#boutique" ${!arg?'aria-current="page"':""}>Tout</a>${Object.entries(CATS).map(([k,v])=>`<a href="#boutique-${k}" ${arg===k?'aria-current="page"':""}>${v}</a>`).join("")}</nav><div class="grid">${list.map(card).join("")}</div></div></section>`},

produit:id=>{const p=P(id);if(!p)return views.boutique();
const o=(a,prompt)=>`<option value="" selected disabled>${prompt}</option>${a.map(x=>`<option value="${x}">${x}</option>`).join("")}`;
const initialPrice=p.pricesByLength?`À partir de ${fmt(startingPrice(p))} la boule`:fmt(p.price);
return `<section><div class="wrap"><p><a href="#boutique-${p.cat}">← ${CATS[p.cat]}</a></p><div class="detail">${img(p,"Photo du produit")}<div><h1 style="font-size:2.4rem">${p.name}</h1><p class="price" id="detailPrice">${initialPrice}</p><p>${p.desc}</p>
<form id="productOptions" data-id="${p.id}"><label for="sl">Longueur</label><select id="sl" required>${o(p.lengths,"Choisir une longueur")}</select><label for="st">Texture</label><select id="st" required>${o(p.textures,"Choisir une texture")}</select><label for="sc">Couleur</label><select id="sc" required>${o(COLORS,"Choisir une couleur")}</select><label for="sq">Quantité</label><input id="sq" type="number" min="1" step="1" required placeholder="Saisir une quantité" style="min-width:90px"><p><button class="btn" id="addDetail" type="submit">Ajouter au panier</button></p></form><p class="note">Description détaillée, entretien et composition : à compléter.</p></div></div></div></section>`},

panier:()=>{if(!cart.length)return `<section><div class="wrap"><h1 style="font-size:2.4rem">Votre panier est vide</h1><p><a class="btn" href="#boutique">Voir la boutique</a></p></div></section>`;
return `<section><div class="wrap"><h1 style="font-size:2.4rem">Panier</h1><table><thead><tr><th>Produit</th><th>Prix</th><th>Quantité</th><th>Sous-total</th><th></th></tr></thead><tbody>${cart.map((i,n)=>{const p=P(i.id),price=priceFor(p,i.len);return `<tr><td><b>${p.name}</b><br><small>${i.len} · ${i.tex} · ${i.color||"Couleur non précisée"}</small></td><td>${priceLabel(p,i.len)}</td><td><span class="qty"><button data-q="${n}" data-d="-1" aria-label="Retirer une unité">−</button>${i.qty}<button data-q="${n}" data-d="1" aria-label="Ajouter une unité">+</button></span></td><td>${fmt(price*i.qty)}</td><td><button class="link" data-rm="${n}">Supprimer</button></td></tr>`}).join("")}</tbody></table><p class="price" style="text-align:right">Total : ${fmt(total())}</p><p style="display:flex;gap:12px;justify-content:flex-end;flex-wrap:wrap"><a class="btn alt" href="#boutique">Continuer mes achats</a><a class="btn" href="#paiement">Passer au paiement</a></p></div></section>`},

paiement:()=>{if(!cart.length)return views.panier();
return `<section><div class="wrap"><h1 style="font-size:2.4rem">Paiement</h1><div class="sum"><h3>Récapitulatif</h3>${cart.map(i=>`<p style="margin:.3em 0">${i.qty} × ${P(i.id).name} (${i.len}, ${i.tex}, ${i.color||"couleur non précisée"}) <span style="float:right">${fmt(priceFor(P(i.id),i.len)*i.qty)}</span></p>`).join("")}<hr><p class="price">Total : ${fmt(total())}</p>
<div id="paypal-button-container"></div>
<p class="note" style="margin-top:16px">Paiement sécurisé via PayPal.</p></div></div></section>`},

confirmation:()=>{const o=lastOrder;if(!o)return views.accueil();
const msg=orderWhatsAppMessage(o);
return `<section><div class="wrap"><h1 style="font-size:2.4rem">Merci pour votre commande</h1><p>Paiement confirmé par PayPal. Numéro de commande : <b>${o.id}</b></p><p><a class="btn alt" target="_blank" rel="noopener" href="${wa(msg)}">CONTINUER SUR WHATSAPP</a></p></div></section>`},

"a-propos":()=>`<section><div class="wrap two"><div><p class="caps" style="color:var(--caramel)">L’univers MBX Hair</p><h1 style="font-size:2.6rem">À propos de ${CONFIG.brand}</h1><p>MBX Hair est une boutique dédiée aux mèches et aux extensions. Nous réunissons différentes textures — lisses, ondulées, bouclées et curly — pour vous accompagner dans vos envies de changement et trouver le style qui vous ressemble.</p><h3>Notre sélection</h3><p>Des styles naturels aux looks plus affirmés, parcourez nos collections et choisissez parmi plusieurs textures et longueurs selon vos envies.</p><h3>Notre engagement</h3><p>Nous souhaitons rendre votre expérience simple et agréable, avec une boutique claire pour découvrir les produits et préparer votre choix en toute tranquillité.</p><h3>À votre écoute</h3><p>Une question sur une texture ou une longueur ? Écrivez-nous sur WhatsApp : nous serons ravis de vous renseigner.</p><p><a class="btn" href="#boutique">Découvrir les collections</a></p></div>${photoSlot(PHOTOS.quality,"Modèle de la collection MBX Hair","portrait")}</div></section>`,

contact:()=>`<section><div class="wrap"><h1 style="font-size:2.6rem">Contact</h1><p style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn alt" target="_blank" rel="noopener" href="${wa()}">WhatsApp Business</a><a class="btn" id="igBtn2" target="_blank" rel="noopener">Instagram</a></p><p>E-mail : ${CONFIG.email?`<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`:"à renseigner"}</p><h2 style="margin-top:40px">Questions fréquentes</h2>
<details><summary>Comment passer commande ?</summary><p>Ajoutez vos produits au panier, passez au paiement et réglez avec PayPal. Vous pouvez ensuite nous écrire sur WhatsApp pour confirmer.</p></details>
<details><summary>Quels moyens de paiement ?</summary><p>PayPal uniquement pour le moment.</p></details>
<details><summary>Quels sont les délais et frais de livraison ?</summary><p>${CONFIG.delivery}</p></details>
<details><summary>Comment entretenir mes mèches ?</summary><p>Conseils d’entretien à compléter.</p></details></div></section>`,

legal:k=>{const T={cgv:"Conditions générales de vente",confidentialite:"Politique de confidentialité",livraison:"Livraison et retours"};
return `<section><div class="wrap"><h1 style="font-size:2.4rem">${T[k]||"Informations"}</h1>${k==="livraison"?"":'<p class="note">Page à rédiger avant la mise en ligne.</p>'}<p>${k==="livraison"?CONFIG.delivery:"Contenu à compléter."}</p></div></section>`}
};

/* Page d’accueil (remplace la première version ci-dessus) */
views.accueil=()=>`
<div class="hero"><div class="wrap">${photoSlot(PHOTOS.model,"Modèle MBX Hair","portrait")}<div class="intro" style="padding:48px 0"><p class="caps" style="margin:0">${CONFIG.brand}</p><h1 class="script">Longueur &amp; volume</h1><p class="caps">Mèches et extensions, du lisse au curly</p><p><a class="btn alt" href="#boutique">Découvrir nos collections</a></p></div></div></div><div class="leo-strip"></div>
<section style="background:#fff"><div class="wrap"><p style="font-size:1.15rem;margin:0;color:var(--choc)"><b>Textures choisies.</b> <i>Styles intemporels.</i> <b>Confiance assurée.</b></p><div class="tiles">${[["lisses","Lisses",PHOTOS.straight],["ondulees","Body Wave",PHOTOS.wavy],["bouclees","Bouclées",PHOTOS.curly],["curly","Curly",PHOTOS.curly],["extensions","Perruques",PHOTOS.lace],["","Tout voir",PHOTOS.quality]].map(([k,v,src])=>`<a class="tile" href="#boutique${k?"-"+k:""}"><img src="${src}" alt=""><small>Collection MBX Hair</small><span>${v}</span></a>`).join("")}</div></div></section>
<section style="padding-top:0"><div class="wrap"><h2>Produits populaires</h2><div class="grid">${PRODUCTS.slice(0,4).map(card).join("")}</div></div></section>
<div class="band"><div class="wrap"><h2>Bienvenue chez ${CONFIG.brand}</h2><p>Du lisse au curly, découvrez une sélection de textures et de longueurs pour créer le style qui vous ressemble. Explorez nos collections et trouvez l’inspiration pour votre prochaine coiffure.</p></div></div>
<section style="background:var(--brown);color:var(--on-choc);text-align:center"><div class="wrap"><h2 class="script" style="font-size:clamp(2.8rem,7vw,4.6rem)">Partagez votre style</h2><div class="insta">${[PHOTOS.cover,PHOTOS.blonde,PHOTOS.wavy,PHOTOS.lace,PHOTOS.curly,PHOTOS.tools].map((src,i)=>photoSlot(src,`Photo de la collection ${i+1}`)).join("")}</div><a class="btn alt" id="igBtn" target="_blank" rel="noopener">Nous suivre sur Instagram</a> <a class="btn" target="_blank" rel="noopener" href="${wa()}">Écrire sur WhatsApp</a></div></section>
<div class="faq"><div class="wrap"><h2>Questions fréquentes</h2><details><summary>Comment passer commande ?</summary><p>Ajoutez vos produits au panier, passez au paiement et réglez avec PayPal.</p></details><details><summary>Quels sont les délais et frais de livraison ?</summary><p>${CONFIG.delivery}</p></details><details><summary>Comment entretenir mes mèches ?</summary><p>Conseils d’entretien à compléter.</p></details></div></div>`;
let paypalSdkLoading=false;
function initPayPal(){
 const container=$("#paypal-button-container");
 if(!container)return;

 const render=()=>{
  container.innerHTML="";
  if(!window.paypal)return;
  window.paypal.Buttons({
   fundingSource:window.paypal.FUNDING.PAYPAL,
   style:{layout:"vertical",color:"gold",shape:"pill",label:"paypal"},
   createOrder:(data,actions)=>actions.order.create({
    purchase_units:[{
     description:"Commande "+CONFIG.brand,
     amount:{currency_code:"EUR",value:total().toFixed(2)}
    }]
   }),
   onApprove:(data,actions)=>actions.order.capture().then(details=>{
    if(details.status==="COMPLETED"){
     window.onPaymentConfirmed({id:details.id,name:details.payer&&details.payer.name?`${details.payer.name.given_name||""} ${details.payer.name.surname||""}`.trim():""});
    }else{
     toast("Le paiement n’a pas été confirmé");
    }
   }).catch(()=>toast("Erreur pendant la confirmation du paiement")),
   onCancel:()=>toast("Paiement annulé"),
   onError:()=>toast("Le paiement PayPal n’a pas pu être chargé")
  }).render(container);
 };

 if(window.paypal){render();return}
 if(paypalSdkLoading)return;
 paypalSdkLoading=true;
 const script=document.createElement("script");
 script.src=`https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(CONFIG.paypalClientId)}&currency=EUR&intent=capture&disable-funding=card,credit`;
 script.onload=()=>{paypalSdkLoading=false;initPayPal()};
 script.onerror=()=>{paypalSdkLoading=false;container.innerHTML="<p class=\"note\">Impossible de charger PayPal. Vérifiez votre connexion Internet.</p>"};
 document.head.appendChild(script);
}
function route(){
 const h=(location.hash||"#accueil").slice(1);const i=h.indexOf("-");
 let name=h,arg="";
 if(h.startsWith("boutique-")){name="boutique";arg=h.slice(9)}
 else if(h.startsWith("produit-")){name="produit";arg=h.slice(8)}
 else if(h.startsWith("legal-")){name="legal";arg=h.slice(6)}
 if(!views[name])name="accueil";
 $("#app").innerHTML=views[name](arg);
 document.body.classList.toggle("product-view",name==="produit");
 if(name!=="accueil")$("#app").insertAdjacentHTML("afterbegin",'<div class="wrap page-back"><a class="btn alt" href="#accueil">← Retour à l’accueil</a></div>');
 if(name==="paiement")initPayPal();
 document.querySelectorAll("nav a[data-r]").forEach(a=>a.toggleAttribute("aria-current",a.dataset.r===name||(a.dataset.r==="boutique"&&name==="produit")));
 const ig=CONFIG.instagram||"#contact";["igBtn","igBtn2"].forEach(x=>{const e=document.getElementById(x);if(e)e.href=ig});
 window.scrollTo(0,0);
}
function chrome(){
 document.title=CONFIG.brand+" – Mèches et extensions";
 $("#brandName").textContent=CONFIG.brand;
 $("#waFloat").href=wa();
 $("#foot").innerHTML=`<div><b style="font:700 1.4rem var(--serif)">${CONFIG.brand}</b><p style="color:#d9c7ae">Mèches et extensions de cheveux.</p></div><div><a href="#boutique">Boutique</a><a href="#a-propos">À propos</a><a href="#contact">Contact</a></div><div><a target="_blank" rel="noopener" href="${CONFIG.instagram||"#contact"}">Instagram</a><a target="_blank" rel="noopener" href="${wa()}">WhatsApp</a></div><div><a href="#legal-cgv">Conditions générales de vente</a><a href="#legal-confidentialite">Politique de confidentialité</a><a href="#legal-livraison">Livraison et retours</a></div><div class="footer-credit">Fait par Ranelle Mampouya</div>`;
}
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-q],[data-rm]");if(!t)return;
 if(t.dataset.q!==undefined){const i=cart[+t.dataset.q];i.qty+=+t.dataset.d;if(i.qty<1)cart.splice(+t.dataset.q,1);save();upd();route()}
 else if(t.dataset.rm!==undefined){cart.splice(+t.dataset.rm,1);save();upd();route()}
});
document.addEventListener("submit",e=>{
 if(e.target.id!=="productOptions")return;
 e.preventDefault();
 const form=e.target,p=P(form.dataset.id),len=$("#sl").value,tex=$("#st").value,color=$("#sc").value,qty=Number($("#sq").value);
 if(!p||!len||!tex||!color||!Number.isInteger(qty)||qty<1){form.reportValidity();return}
 add(p.id,len,tex,color,qty);
});
document.addEventListener("invalid",e=>{
 const field=e.target;
 if(!field.form||field.form.id!=="productOptions")return;
 const messages={sl:"Veuillez sélectionner une longueur.",st:"Veuillez sélectionner une texture.",sc:"Veuillez sélectionner une couleur.",sq:"Veuillez saisir une quantité entière d’au moins 1."};
 field.setCustomValidity(messages[field.id]||"Veuillez vérifier ce champ.");
},true);
document.addEventListener("input",e=>{
 if(e.target.form&&e.target.form.id==="productOptions")e.target.setCustomValidity("");
});
document.addEventListener("change",e=>{
 if(e.target.form&&e.target.form.id==="productOptions")e.target.setCustomValidity("");
 if(e.target.id!=="sl")return;
 const form=$("#productOptions");
 if(!form)return;
 const p=P(form.dataset.id);
 if(p)$("#detailPrice").textContent=priceLabel(p,e.target.value);
});
/* À appeler UNIQUEMENT par l’intégration PayPal, après vérification serveur de la capture du paiement. */
window.onPaymentConfirmed=function(details){
 lastOrder={id:"MBX-"+String(details.id).slice(-8).toUpperCase(),name:details.name||"",items:cart.slice(),total:total()};
 cart=[];save();upd();window.location.assign(wa(orderWhatsAppMessage(lastOrder)));
};
window.addEventListener("hashchange",route);
chrome();upd();route();
if(removedCartItems){save();toast(`${removedCartItems} article${removedCartItems>1?"s":""} retiré${removedCartItems>1?"s":""} du panier car indisponible.`)}

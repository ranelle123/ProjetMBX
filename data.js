/* ===== À RENSEIGNER : tout ce qui change se trouve ici ===== */
const CONFIG = {
  brand: "MBX Hair",
  whatsapp: "33667725348", // numéro WhatsApp Business, format international sans « + »
  instagram: "",           // lien du compte Instagram officiel
  email: "",               // adresse e-mail de contact
  paypalMerchantId: "RanelleMampouya794", // identifiant Marchand PayPal
  paypalClientId: "AaxYh68jQczwndyHcGQv09SBMVF_KbYXax4PzgPXJ-i2c1TJQXofOXIacEhi_sRY3SgiMKJGeIdrmxTc", // Client ID PayPal
  delivery: "Le délai estimé de livraison est de 7 à 11 jours. Il peut varier selon la destination et les conditions d’acheminement. Pour toute question sur votre livraison ou les frais éventuels, contactez-nous par WhatsApp."
};
const CATS = {lisses:"Mèches lisses", ondulees:"Body Wave", bouclees:"Mèches bouclées", curly:"Mèches curly", extensions:"Perruques"};
const L = ["26 pouces","28 pouces","30 pouces"];
const COLORS = ["Noir","Marron","Blond"];
const BUNDLE_PRICES = {"26 pouces":25,"28 pouces":30,"30 pouces":35};
const PHOTOS = {
 cover:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08.jpeg",
 blonde:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08%20(1).jpeg",
 wavy:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08%20(2).jpeg",
 lace:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08%20(3).jpeg",
 straight:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08%20(4).jpeg",
 curly:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08%20(5).jpeg",
 model:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08%20(6).jpeg",
 quality:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08%20(7).jpeg",
 tools:"image/WhatsApp%20Image%202026-12-18%20at%2002.20.08%20(8).jpeg"
};
/* Prix, descriptions et photos provisoires : à remplacer (champ photo: "url" pour afficher une image). */
const PRODUCTS = [
 {id:"l1",cat:"lisses",name:"Mèches lisses Soie",desc:"Un lissé net et fluide, à porter en pose classique.",pricesByLength:BUNDLE_PRICES,photo:PHOTOS.straight,lengths:L,textures:["Lisse naturel","Lisse bien raide"]},
 {id:"o1",cat:"ondulees",name:"Body Wave",desc:"Des ondulations larges et douces pour un volume naturel.",pricesByLength:BUNDLE_PRICES,photo:PHOTOS.wavy,lengths:L,textures:["Ondulé large","Ondulé serré"]},
 {id:"b1",cat:"bouclees",name:"Mèches bouclées Boucle",desc:"Des boucles souples et définies.",pricesByLength:BUNDLE_PRICES,photo:PHOTOS.curly,lengths:L,textures:["Boucle souple","Boucle serrée"]},
 {id:"c1",cat:"curly",name:"Mèches curly Cacao",desc:"Un curly dense pour beaucoup de volume.",pricesByLength:BUNDLE_PRICES,photo:PHOTOS.curly,lengths:L,textures:["Curly 3B","Curly 3C"]},
 {id:"c2",cat:"extensions",name:"Perruque Lace WIGS",desc:"Une perruque lace au rendu naturel, facile à coiffer.",price:66,photo:PHOTOS.lace,lengths:L,textures:["Curly léger"]},
];

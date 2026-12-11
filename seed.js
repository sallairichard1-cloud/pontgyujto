// Kezdő szabálylista – csak egy új, üres pontgyűjtő első indításakor töltődik be.
export const SEED = [
 {
  "id": "g-e1",
  "acct": "grincs",
  "type": "earn",
  "order": 1,
  "pts": 5,
  "text": "Ha kérés nélkül küldesz egy képet a napodról."
 },
 {
  "id": "g-e2",
  "acct": "grincs",
  "type": "earn",
  "order": 2,
  "pts": 10,
  "text": "Ha megtanítasz valamire, amiben te vagy a jobb."
 },
 {
  "id": "g-e3",
  "acct": "grincs",
  "type": "earn",
  "order": 3,
  "pts": 15,
  "text": "Ha egy találkozó végén azt mondod: „ezt meg kéne ismételni”."
 },
 {
  "id": "g-e4",
  "acct": "grincs",
  "type": "earn",
  "order": 4,
  "pts": 20,
  "text": "Ha a „mi a baj?” kérdésre a „semmi” helyett elmondod, mi bánt."
 },
 {
  "id": "g-e5",
  "acct": "grincs",
  "type": "earn",
  "order": 5,
  "pts": 25,
  "text": "Ha együtt főzünk, és kiderül, hogy a konyhában is jó csapat vagyunk."
 },
 {
  "id": "g-e6",
  "acct": "grincs",
  "type": "earn",
  "order": 6,
  "pts": 30,
  "text": "Ha egy egész héten egyetlen pontot sem kell levonnom tőled."
 },
 {
  "id": "g-e7",
  "acct": "grincs",
  "type": "earn",
  "order": 7,
  "pts": 50,
  "text": "Ha egyszer beírsz a Grincs-szabályok közé egy szabályt, amit én találtam ki."
 },
 {
  "id": "g-p1",
  "acct": "grincs",
  "type": "penalty",
  "order": 1,
  "pts": 10,
  "text": "Ha azt mondod, „ez most nem számít”, amikor nekem járna pont."
 },
 {
  "id": "g-p2",
  "acct": "grincs",
  "type": "penalty",
  "order": 2,
  "pts": 15,
  "text": "„Mindegy, hova megyünk” – aztán egyik ötletem sem tetszik."
 },
 {
  "id": "g-p3",
  "acct": "grincs",
  "type": "penalty",
  "order": 3,
  "pts": 20,
  "text": "Ha pont akkor írsz át egy szabályt, amikor épp pontot kapnék érte."
 },
 {
  "id": "g-p4",
  "acct": "grincs",
  "type": "penalty",
  "order": 4,
  "pts": 25,
  "text": "Ha a „semmi baj” után kiderül, hogy mégis baj van."
 },
 {
  "id": "g-p5",
  "acct": "grincs",
  "type": "penalty",
  "order": 5,
  "pts": 30,
  "text": "Visszavágó levonás minden önkényes Grincs-levonásért."
 },
 {
  "id": "g-r1",
  "acct": "grincs",
  "type": "reward",
  "order": 1,
  "pts": 10,
  "text": "Egy forró csoki."
 },
 {
  "id": "g-r2",
  "acct": "grincs",
  "type": "reward",
  "order": 2,
  "pts": 15,
  "text": "Egy szelet sütemény a kedvenc cukrászdádból. 🍰"
 },
 {
  "id": "g-r3",
  "acct": "grincs",
  "type": "reward",
  "order": 3,
  "pts": 20,
  "text": "Amnesztia: egy levonásodat törlöm, mintha meg sem történt volna."
 },
 {
  "id": "g-r4",
  "acct": "grincs",
  "type": "reward",
  "order": 4,
  "pts": 25,
  "text": "Egy kávé. ☕"
 },
 {
  "id": "g-r6",
  "acct": "grincs",
  "type": "reward",
  "order": 6,
  "pts": 40,
  "text": "Egy esti séta a karácsonyi fények között."
 },
 {
  "id": "g-r7",
  "acct": "grincs",
  "type": "reward",
  "order": 7,
  "pts": 50,
  "text": "Egy este, amit én szervezek – neked csak annyit kell mondanod, hogy „igen”."
 },
 {
  "id": "g-r5",
  "acct": "grincs",
  "type": "reward",
  "order": 8,
  "pts": 75,
  "text": "Egy napig bármit kérsz, mindenre igent mondok. (Normális keretek között.) 😄"
 },
 {
  "id": "g-r8",
  "acct": "grincs",
  "type": "reward",
  "order": 9,
  "pts": 100,
  "text": "Egy egész napos kirándulás oda, ahová te szeretnéd."
 },
 {
  "id": "g-z1",
  "acct": "grincs",
  "type": "prize",
  "order": 1,
  "pts": 0,
  "text": "Egy meglepetés, amit én találok ki – annyit elárulok, hogy megéri. ❤"
 },
 {
  "id": "g-f1",
  "acct": "grincs",
  "type": "fine",
  "order": 1,
  "pts": 0,
  "text": "A Mikulás akkor is jóváírhat pontot, ha a Grincs szerint nem járt."
 },
 {
  "id": "g-f2",
  "acct": "grincs",
  "type": "fine",
  "order": 2,
  "pts": 0,
  "text": "A Mikulás jó napokon dupla pontot is adhat."
 },
 {
  "id": "g-f3",
  "acct": "grincs",
  "type": "fine",
  "order": 3,
  "pts": 0,
  "text": "A Grincs levon, a Mikulás visszaír, a Grincs újra levon… A pontállás nem változik, de legalább nem unatkozunk."
 },
 {
  "id": "g-f4",
  "acct": "grincs",
  "type": "fine",
  "order": 4,
  "pts": 0,
  "text": "A beváltott jutalom nem jár vissza – de újra lehet gyűjteni rá."
 },
 {
  "id": "r-e1",
  "acct": "richie",
  "type": "earn",
  "order": 1,
  "pts": 5,
  "text": "Ha reggel magadtól tudsz jó reggelt kívánni."
 },
 {
  "id": "r-e2",
  "acct": "richie",
  "type": "earn",
  "order": 2,
  "pts": 10,
  "text": "Ha legalább egyszer megnevettetsz."
 },
 {
  "id": "r-e3",
  "acct": "richie",
  "type": "earn",
  "order": 3,
  "pts": 15,
  "text": "Ha nem csak beszélsz a kávéról, hanem meg is hívsz rá."
 },
 {
  "id": "r-e4",
  "acct": "richie",
  "type": "earn",
  "order": 4,
  "pts": 20,
  "text": "Ha egy napig nem próbálod sajnáltatni magad."
 },
 {
  "id": "r-e5",
  "acct": "richie",
  "type": "earn",
  "order": 5,
  "pts": 25,
  "text": "Ha önként vállalod a mosogatást a vacsora után."
 },
 {
  "id": "r-e6",
  "acct": "richie",
  "type": "earn",
  "order": 6,
  "pts": 50,
  "text": "Ha elviseled a Grincs hangulatváltozásait reklamáció nélkül. 😂"
 },
 {
  "id": "r-p1",
  "acct": "richie",
  "type": "penalty",
  "order": 1,
  "pts": 10,
  "text": "Indokolatlan nyafogás."
 },
 {
  "id": "r-p2",
  "acct": "richie",
  "type": "penalty",
  "order": 2,
  "pts": 20,
  "text": "Kifogáskeresés."
 },
 {
  "id": "r-p3",
  "acct": "richie",
  "type": "penalty",
  "order": 3,
  "pts": 30,
  "text": "Eltűnés, majd „bocsi, elaludtam”."
 },
 {
  "id": "r-p4",
  "acct": "richie",
  "type": "penalty",
  "order": 4,
  "pts": 50,
  "text": "Ha azt hiszed, hogy minden poénod vicces."
 },
 {
  "id": "r-r1",
  "acct": "richie",
  "type": "reward",
  "order": 1,
  "pts": 10,
  "text": "Egy szelet rántott hús."
 },
 {
  "id": "r-r2",
  "acct": "richie",
  "type": "reward",
  "order": 2,
  "pts": 15,
  "text": "Egy puszi. 😘"
 },
 {
  "id": "r-r3",
  "acct": "richie",
  "type": "reward",
  "order": 3,
  "pts": 20,
  "text": "Egy nagy ölelés."
 },
 {
  "id": "r-r4",
  "acct": "richie",
  "type": "reward",
  "order": 4,
  "pts": 25,
  "text": "Egy bögre kávé. ☕"
 },
 {
  "id": "r-r5",
  "acct": "richie",
  "type": "reward",
  "order": 5,
  "pts": 30,
  "text": "Egy házi készítésű vacsora."
 },
 {
  "id": "r-r6",
  "acct": "richie",
  "type": "reward",
  "order": 6,
  "pts": 40,
  "text": "Egy egész este nyafogás nélkül. 😂"
 },
 {
  "id": "r-r7",
  "acct": "richie",
  "type": "reward",
  "order": 7,
  "pts": 50,
  "text": "Egy személyre szabott kívánság teljesítése."
 },
 {
  "id": "r-r8",
  "acct": "richie",
  "type": "reward",
  "order": 8,
  "pts": 75,
  "text": "Egy extra hosszú ölelés, reklamáció nélkül. ❤"
 },
 {
  "id": "r-r9",
  "acct": "richie",
  "type": "reward",
  "order": 9,
  "pts": 100,
  "text": "VIP-jutalom: egy titkos meglepetés. 😊"
 },
 {
  "id": "r-z1",
  "acct": "richie",
  "type": "prize",
  "order": 1,
  "pts": 0,
  "text": "Egy közös kávé, egy jó nagy nevetés, és talán még a Grincs szíve is megnő három számmal. ❤"
 },
 {
  "id": "r-f1",
  "acct": "richie",
  "type": "fine",
  "order": 1,
  "pts": 0,
  "text": "A pontok készpénzre nem válthatók."
 },
 {
  "id": "r-f2",
  "acct": "richie",
  "type": "fine",
  "order": 2,
  "pts": 0,
  "text": "A pontok nem örökölhetők és nem ruházhatók át."
 },
 {
  "id": "r-f3",
  "acct": "richie",
  "type": "fine",
  "order": 3,
  "pts": 0,
  "text": "A sajnáltatás nem számít fizetőeszköznek."
 },
 {
  "id": "r-f4",
  "acct": "richie",
  "type": "fine",
  "order": 4,
  "pts": 0,
  "text": "A jutalmak beváltása kizárólag személyesen történik."
 },
 {
  "id": "r-f5",
  "acct": "richie",
  "type": "fine",
  "order": 5,
  "pts": 0,
  "text": "A Grincs fenntartja a jogot a pontok önkényes levonására."
 }
];

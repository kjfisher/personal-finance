/* Future Millionaires Arcade: Semester 2 (Jan 2027) class roster for scenario names (first name + last initial only).
   Games call fmNames(n) to get n different random names. To change the roster each semester,
   replace the list below. Nothing is saved or sent anywhere. */
window.FM_ROSTER = [
 /* Block 1 */ "Miranda B","Brianna C","Anny C","Giovanni C","John Vincent D","Jacob D","Noah D","Kristopher F","Angelique F","Ronald F","Miguel G","Andre I","Jacob K","Arya L","William L","Giancarlo L","Marco M","Stephanie M","Brandon M","Laisha M","Nadia N","Erik S","Alexander S","Gianna T","Vanessaruby V","Jacob Z",
 /* Block 3 */ "Kyrie Joy B","Travis B","Amy G","Nathan H","Joseph H","Daria K","Destiny M","Luis M","Isabella M","Louay M","Tyler M","Magdalena P","Fernando R","Denis R","Kaylee R","Yanuell R","Daria S","Eric S","Stavroula S","Nathan S","Kylie T","Alysson T","Nathan T","John V","Aiden W","Antonio W","Jadaeh W","Diego Z",
 /* Block 5 */ "Anthony A","Kyle B","Lucas B","Hannah C","Aiden D","Stella D","Amelia F","Daniel G","John G","Litzy J","Michael K","Makenna K","Kellen M","Vidal M","Dylan M","Gabriel N","Yaani P","Kevin P","Dillon R","Ariana R","Joshua R","Nicholas S","Enrique S","Emma S","Markus S","Ethan S","Daniel S","Alexander T","Brooklyn W","Dylan Y",
 /* Block 7 */ "Juaquin A","Andrea A","Arten B","Mia B","Parker B","Ivan C","Johann C","Jonathan E","Kristal G","Karen H","Zofia J","Alia J","Cayleb K","Samuel K","Maksym K","Kristian M","Karol M","Amina N","Nathan O","Crystal O","Pratham P","Shaurya P","Aymar R","Nicole S","Maria S","Andrew S","Luke T","Brian T","Sherleen V"
];
window.fmNames = function (n, fallback) {
  var r = (window.FM_ROSTER || []).slice(), out = [];
  for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; }
  for (var k = 0; k < n; k++) out.push(r[k] ? r[k] + '.' : (fallback && fallback[k]) || 'Student');
  return out;
};
/* fmSwapData(data, ["Jordan","Maya"]): replaces each made-up name inside every string of an object/array
   (in place) with a different random roster name. Returns the {old: new} map. */
/* Names used with he/she wording get a student with a typically matching first name (FM_F / FM_M).
   Edit these two lists if a student's name is in the wrong one. */
window.FM_F = ["Alia", "Alysson", "Amelia", "Amina", "Amy", "Andrea", "Angelique", "Anny", "Ariana", "Arya", "Aymar", "Brianna", "Brooklyn", "Crystal", "Daria", "Destiny", "Emma", "Gianna", "Hannah", "Isabella", "Jadaeh", "Karen", "Kaylee", "Kristal", "Kylie", "Kyrie", "Laisha", "Litzy", "Magdalena", "Makenna", "Maria", "Mia", "Miranda", "Nadia", "Nicole", "Sherleen", "Stavroula", "Stella", "Stephanie", "Vanessaruby", "Yaani", "Zofia"];
window.FM_M = ["Aiden", "Alexander", "Andre", "Andrew", "Anthony", "Antonio", "Arten", "Brandon", "Brian", "Cayleb", "Daniel", "Denis", "Diego", "Dillon", "Dylan", "Enrique", "Eric", "Erik", "Ethan", "Fernando", "Gabriel", "Giancarlo", "Giovanni", "Ivan", "Jacob", "Johann", "John", "Jonathan", "Joseph", "Joshua", "Juaquin", "Karol", "Kellen", "Kevin", "Kristian", "Kristopher", "Kyle", "Louay", "Lucas", "Luis", "Luke", "Maksym", "Marco", "Markus", "Michael", "Miguel", "Nathan", "Nicholas", "Noah", "Parker", "Pratham", "Ronald", "Samuel", "Shaurya", "Travis", "Tyler", "Vidal", "William", "Yanuell"];
window.__fmMap = window.__fmMap || {}; window.__fmUsed = window.__fmUsed || {};
function fmTake(g) {
  var r = (window.FM_ROSTER || []).filter(function (n) { if (window.__fmUsed[n]) return false; if (!g) return true; var f = n.split(' ')[0]; return (g === 'f' ? window.FM_F : window.FM_M).indexOf(f) >= 0; });
  if (!r.length) return null;
  var n = r[Math.floor(Math.random() * r.length)]; window.__fmUsed[n] = 1; return n + '.';
}
/* fmSwapData(data, ["Jordan","Maya:f","Theo:m"]): replaces each made-up name inside every string of an
   object/array (in place) with a roster name. The same made-up name always gets the same student on a page.
   ":f" / ":m" = the text uses she/he for that person. Returns the {old: new} map. */
window.fmSwapData = function (data, olds) {
  var names = [];
  olds.forEach(function (o) { var p = o.split(':'), n = p[0], g = p[1];
    if (!window.__fmMap[n]) window.__fmMap[n] = fmTake(g) || fmTake() || n; names.push(n); });
  var map = window.__fmMap;
  var re = new RegExp('\\b(' + names.join('|') + ')\\b(?: [A-Z]\\.)?', 'g');
  function fix(s) { return s.replace(re, function (m, o) { return map[o]; }); }
  (function walk(x) {
    if (Array.isArray(x)) { for (var i = 0; i < x.length; i++) { if (typeof x[i] === 'string') x[i] = fix(x[i]); else if (x[i] && typeof x[i] === 'object') walk(x[i]); } }
    else if (x && typeof x === 'object') { for (var k in x) { if (typeof x[k] === 'string') x[k] = fix(x[k]); else if (x[k] && typeof x[k] === 'object') walk(x[k]); } }
  })(data);
  return map;
};
/* fmName("Theo") = the student standing in for "Theo" on this page (for names written in code). */
window.fmName = function (n) { return (window.__fmMap && window.__fmMap[n]) || n; };
/* fmSwapDOM(["Jada:f"]): swap made-up names in text already on the page (intro text written in the HTML). */
window.fmSwapDOM = function (olds) {
  var holder = {t: ''}, names = olds.map(function (o) { return o.split(':')[0]; });
  window.fmSwapData([], olds);
  var map = window.__fmMap, re = new RegExp('\\b(' + names.join('|') + ')\\b(?: [A-Z]\\.)?', 'g');
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return /SCRIPT|STYLE/.test(n.parentNode.nodeName) ? 2 : 1; } }), n;
  while ((n = w.nextNode())) if (re.test(n.nodeValue)) { re.lastIndex = 0; n.nodeValue = n.nodeValue.replace(re, function (m, o) { return map[o]; }); }
};

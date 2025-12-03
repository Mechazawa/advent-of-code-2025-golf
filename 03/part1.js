i = require('fs').readFileSync(0, 'utf8');

g=`(?:${[...'987654321'].map(x=>`\\d*?(${x})`).join('|')})`
throw i.matchAll(RegExp('^'+g+g,'gm')).reduce((a,[_,...v])=>+v.join('')+a,0)

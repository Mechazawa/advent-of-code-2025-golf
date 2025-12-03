i = require('fs').readFileSync(0, 'utf8');

g=`(?:${[...'987654321'].map(x=>`\\d*?(${x})`).join`|`})`
throw i.matchAll(RegExp('^'+g.repeat(12),'gm')).reduce((a,[_,...v])=>+v.join``+a,0)

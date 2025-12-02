i = require('fs').readFileSync(0, 'utf8');

o=0;i.split`,`.map(l=>{for([m,M]=l.split`-`;m<=+M;m++)o+=/^(\d+)\1+$/.test(m)*m});throw o

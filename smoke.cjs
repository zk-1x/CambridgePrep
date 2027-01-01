const assert=require('assert'),elements={},localStorage={cpStats:'[[1,2],[3,4],[5,6]]'},window={scrollTo(){}}
function get(k){return elements[k]??={selectedIndex:0,value:k==='gate'?'AND':'10',style:{setProperty(){}},classList:{add(){}},children:[],append(x){this.children.push(x)},replaceChildren(){this.children=[]},setAttribute(){}}}
const document={getElementById:get,querySelector:get,querySelectorAll:s=>get(s.split(' ')[0].replace('#','')).children,createElement:()=>get(Math.random())}
const vm=require('node:vm');const src=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];vm.runInNewContext(src+'\n'+tests(),{document,window,localStorage,require,assert,get,console});function tests(){return String.raw`
assert.deepEqual(scores[0],[9,12])
get('code').value=require('fs').readFileSync('index.html','utf8').split('rows=9')[1].split('>')[1].split('</textarea')[0].split('<')[0];run();assert.equal(get('out').textContent,15)
assert.deepEqual(simulate('X <- 0\nFOR J <- 1 TO 3\nFOR K <- 1 TO 4\nX <- X+2\nNEXT K\nNEXT J\nOUTPUT X').output,[24])
assert.throws(()=>simulate('FOR I ← 1 TO 3000\nNEXT I'))
assert.throws(()=>simulate('OUTPUT alert(1)'))
for(let n=0;n<256;n++)for(let b of [2,10,16]){get('base').value=b;get('value').value=fmt(n,b);get('value').oninput();assert.equal(byte,n)}
for(let [i,g] of Object.keys(gates).entries())for(let n=0;n<4;n++){A=n>>1;B=n%2;get('gate').value=g;logic();assert.equal(gates[g](A,B),['0001','0111','0110','1110','1000','1100'][i][n])}
for(let i=0;i<300;i++){let [q,o]=drill(i%3);assert.equal(new Set(o).size,o.length);if(i%3===2)assert.equal(simulate(q.slice(q.indexOf('\n'))).output[0],o[0]);ask();get('choices').children[0].onclick()}
assert.equal(scores.reduce((s,x)=>s+x[1],0),312)
console.log('passed')
`}

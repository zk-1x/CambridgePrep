// Run with Node 18+ from the repository root. No dependencies.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync('index.html','utf8')
const source=html.split('<script>')[1].split('</script>')[0].split('save();go(db.exam?4:0)')[0]
const localStorage={cpV1:'[[1,2],[2,3],[0,1]]',getItem(){return null},setItem(){}}
require('node:vm').runInNewContext(source+'\n('+test.toString()+')()', {assert,console,localStorage},{timeout:5000})
function test(){
 assert.equal(totals().join(','),'3,6')
 assert.equal(units.length,17)
 for(let u of units){
 assert.equal(u.cards.length,3)
 for(let [q,o,w] of u.cards){assert.ok(q&&w&&o.every(Boolean));assert.equal(new Set(o).size,4)}
 }
 for(let i=0;i<256;i++)for(let b of [2,10,16])assert.equal(parseInt(fmt(i,b),b),i)
 for(let [i,g] of Object.keys(gates).entries()){
 let bits=[0,1,2,3].map(n=>gates[g](n>>1,n%2)).join('')
 assert.equal(bits,['0001','0111','0110','1110','1000','1100'][i])
 }
 for(let i=0;i<8;i++)assert.equal(calculate([i>>2,i>>1&1,i&1]).at(-1),((i>>2)^(i>>1&1))&(i&1))
 examples.forEach(([,s,raw],i)=>assert.equal(simulate(s,raw).output.join(','),['15','1','5,4,3,2,1','88','-5'][i]))
 assert.equal(simulate('FOR I <- 3 TO 1 STEP -1\nOUTPUT I\nNEXT I').output.join(','),'3,2,1')
 assert.equal(simulate('OUTPUT DIV(17, 5) + MOD(17, 5)').output[0],5)
 assert.throws(()=>simulate('OUTPUT 3 DIV 0'))
 assert.throws(()=>simulate('WHILE TRUE\nENDWHILE'))
 assert.throws(()=>simulate('DECLARE A : ARRAY[1:3] OF INTEGER\nA[4] ← 2'))
 assert.throws(()=>simulate('OUTPUT alert(1)'))
 for(let i=0;i<1700;i++){
 let x=make(i%17)
 assert.ok(x.o.includes(x.a)&&x.why&&x.q)
 assert.equal(new Set(x.o).size,x.o.length)
 if(x.q.startsWith('What is printed?'))assert.equal(String(simulate(x.q.slice(x.q.indexOf('\n'))).output[0]),x.a)
 }
 console.log('Passed: migration, content, number systems, gates, interpreter and 1700 generated questions.')
}

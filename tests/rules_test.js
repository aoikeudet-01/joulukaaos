const t=require('targaryen'),r=require('../database.rules.json');
for(const auki of [true,false,null]){const db=t.database(r,{auki,rooms:{abc234:{ping:{a:1}}}}),w=(p,v)=>db.as(null).write(p,v).allowed,rd=p=>db.as(null).read(p).allowed;
console.log('auki =',auki,'| peli:',w('/rooms/abc234/state','x'),w('/rooms/abc234/join/p1',{name:'Mummi',av:3,n:5}),w('/rooms/abc234/ping/test',1),w('/rooms/abc234',null),rd('/rooms/abc234/state'),'| pitää olla false:',w('/auki',true),rd('/auki'),rd('/rooms'),w('/rooms/abc234/muu',1))}

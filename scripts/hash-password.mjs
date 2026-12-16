import {randomBytes,scryptSync} from 'node:crypto';
import {createInterface} from 'node:readline';
import {Writable} from 'node:stream';
if(!process.stdin.isTTY){console.error('Run this command in an interactive terminal.');process.exit(1);}
const output=new Writable({write(_chunk,_encoding,callback){callback();}});
const rl=createInterface({input:process.stdin,output,terminal:true});
process.stdout.write('Админы PIN код (4–8 цифр) эсвэл нууц үг (12+ тэмдэгт): ');
const password=await new Promise(resolve=>rl.question('',resolve));
rl.close();process.stdout.write('\n');
const isPin=/^[0-9]{4,8}$/.test(password);
if(!isPin&&(password.length<12||password.length>512)){console.error('4–8 цифртэй PIN эсвэл 12–512 тэмдэгттэй нууц үг ашиглана уу.');process.exit(1);}
const salt=randomBytes(16);
const hash=scryptSync(password,salt,64,{N:65536,r:8,p:2,maxmem:96*1024*1024});
console.log('ADMIN_PASSWORD_HASH=scrypt:'+salt.toString('hex')+':'+hash.toString('hex'));

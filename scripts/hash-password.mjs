import {randomBytes,scryptSync} from 'node:crypto';
import {createInterface} from 'node:readline';
import {Writable} from 'node:stream';
if(!process.stdin.isTTY){console.error('Run this command in an interactive terminal.');process.exit(1);}
const output=new Writable({write(_chunk,_encoding,callback){callback();}});
const rl=createInterface({input:process.stdin,output,terminal:true});
process.stdout.write('Админы нууц үг (12+ тэмдэгт): ');
const password=await new Promise(resolve=>rl.question('',resolve));
rl.close();process.stdout.write('\n');
if(password.length<12||password.length>512){console.error('12–512 тэмдэгт ашиглана уу.');process.exit(1);}
const salt=randomBytes(16);
const hash=scryptSync(password,salt,64,{N:65536,r:8,p:2,maxmem:96*1024*1024});
console.log('ADMIN_PASSWORD_HASH=scrypt:'+salt.toString('hex')+':'+hash.toString('hex'));

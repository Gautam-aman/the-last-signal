# Seed a portable record at the GT, partway through a porter fare.
import subprocess
subprocess.run(['node','--input-type=module','-e',"""
import {readFileSync,writeFileSync} from 'node:fs';
import {pack} from './src/Extension.js';
const book=new Uint32Array(32);book.set([4200,0,7,9,24,24,6,36,72,72,18]);
book[18]=2;book[19]=1;
writeFileSync(process.argv[2],pack(readFileSync(process.argv[1]),book))
""",str(out/'point5.tls'),str(out/'fare.tls')],check=True)
press('k');visible('#saves');p.set_input_files('#pickFile',str(out/'fare.tls'))
p.wait_for_function("document.querySelector('#saveNote').textContent.includes('Press L to replace')")
press('l');hidden('#saves');press('e');visible('#dash')
p.wait_for_function("document.querySelector('#localTip').textContent.includes('Ajith aboard')")
p.wait_for_timeout(3300);snap('passenger')
press('m');visible('#map');assert p.locator('#go').is_disabled();press('m')
press('e');hidden('#dash')
p.wait_for_function("!document.querySelector('#localTip').textContent.includes('aboard')")

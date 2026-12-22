// 重新生成 src/vendor/（仅在新增 Tailwind 类名或 Phosphor 图标后需要，日常 build 不用跑）。
// 前置：npm i -D tailwindcss@3.4.17（在任意目录，把 node_modules/.bin/tailwindcss 路径传进来或装在本目录）。
// 用法：node scripts/vendor.mjs
// Phosphor 子集需要 python3 + fontTools（pip install fonttools brotli）。
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'sm-vendor-'));

// 1) Tailwind 预编译：扫描 src/ 全部类名，生成静态 CSS
writeFileSync(join(tmp, 'tailwind.config.js'), `module.exports={darkMode:'class',content:[${JSON.stringify(join(root, 'src/**/*.{html,js}'))}],theme:{extend:{fontFamily:{sans:['Inter','-apple-system','BlinkMacSystemFont','PingFang SC','Hiragino Sans GB','Microsoft YaHei','sans-serif'],mono:['JetBrains Mono','SFMono-Regular','Consolas','monospace']},colors:{obsidian:'#040405',surface:'#0f0f12'}}},plugins:[]}`);
writeFileSync(join(tmp, 'in.css'), '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
execFileSync('npx', ['-y', 'tailwindcss@3.4.17', '-c', join(tmp, 'tailwind.config.js'), '-i', join(tmp, 'in.css'),
  '-o', join(root, 'src/vendor/tailwind.css'), '--minify'], { stdio: 'inherit' });

// 2) Phosphor 图标子集：只保留 src/ 里用到的图标，woff2 内嵌 base64
const py = `
import re,os,urllib.request,base64,subprocess,glob
root=${JSON.stringify(root)}
src=''.join(open(f).read() for f in glob.glob(root+'/src/**/*',recursive=True) if os.path.isfile(f) and 'vendor' not in f)
used=sorted(set(re.findall(r'ph-([a-z][a-z0-9-]*)',src)) - {'fill'})
out=[]
for weight,family in [('regular','Phosphor'),('fill','Phosphor-Fill')]:
    base=f'https://unpkg.com/@phosphor-icons/web@2.1.1/src/{weight}/'
    css=urllib.request.urlopen(base+'style.css').read().decode()
    open('/tmp/'+family+'.woff2','wb').write(urllib.request.urlopen(base+family+'.woff2').read())
    rules={m.group(1):m.group(2) for m in re.finditer(r'\\.ph-([a-z0-9-]+):before\\s*\\{\\s*content:\\s*"\\\\([0-9a-f]+)"',css)}
    basecls=re.search(r'(\\.ph(?:-fill)?\\s*\\{[^}]*\\})',css)
    codes=[rules[u] for u in used if u in rules]
    subprocess.run(['python3','-m','fontTools.subset','/tmp/'+family+'.woff2','--unicodes='+','.join('U+'+c.upper() for c in codes),'--flavor=woff2','--output-file=/tmp/'+family+'-sub.woff2','--layout-features=*'],check=True,capture_output=True)
    b64=base64.b64encode(open('/tmp/'+family+'-sub.woff2','rb').read()).decode()
    out.append(f'@font-face{{font-family:"{family}";src:url(data:font/woff2;base64,{b64}) format("woff2");font-weight:normal;font-style:normal;font-display:block}}')
    if basecls: out.append(re.sub(r'\\s+',' ',basecls.group(1)))
    prefix='ph' if weight=='regular' else 'ph-fill'
    for u in used:
        if u in rules: out.append(f'.{prefix}.ph-{u}:before{{content:"\\\\{rules[u]}"}}')
open(root+'/src/vendor/phosphor.css','w').write('\\n'.join(out)+'\\n')
print('phosphor icons:',len(used))
`;
execFileSync('python3', ['-c', py], { stdio: 'inherit' });
console.log('vendor 已重新生成，接着跑 node build.mjs');

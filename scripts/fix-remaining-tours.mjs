import { readFileSync, writeFileSync } from 'node:fs';

const files = [
  'lib/content/en/tour-west-mebon-sunset-boat.js',
  'lib/content/ja/tour-west-mebon-sunset-boat.js',
  'lib/content/zh/tour-west-mebon-sunset-boat.js',
];
const needle = '</li></ul>\r?\n    <div class="mt-10 grid';
const fix = '</li></ul>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div class="mt-10 grid';

for (const f of files) {
  let s = readFileSync(f, 'utf8');
  const re = new RegExp(needle);
  if (!re.test(s)) { console.log('PATTERN NOT FOUND', f); continue; }
  s = s.replace(re, fix);
  writeFileSync(f, s);
  console.log('fixed', f);
}

import re, sys
path = sys.argv[1]
lines = open(path, encoding='utf8').read().split('\n')
bal = 0
for i, l in enumerate(lines, 1):
    bal += len(re.findall(r'<div', l)) - l.count('</div>')
    if re.search(r'<section|</section|class="mt-10|tour-options|tour-option-card\b', l):
        print(i, bal, l.strip()[:100])
print('final', bal)

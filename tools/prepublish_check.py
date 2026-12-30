"""Pre-publication check: local paths, personal data and book files must not be in tracked files.
Usage: python tools/prepublish_check.py   (run at the repository root; also for the case study repository)
A bare "AppData" can be a variable name or a pattern, not a path of this PC. Only that word, and only in the files listed
in prepublish_allow.json with a reason, is let through; it is still printed."""
import getpass, json, os, subprocess, re, zipfile, sys
pat = re.compile(rb'[A-Za-z]:\\?(Users|Github)|/c/Users|[A-Za-z]:/(Users|Github)|AppData|@gmail\.com|BEGIN [A-Z ]*PRIVATE|\b'
                 + re.escape(getpass.getuser().encode()) + rb'\b', re.I)
allow = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'prepublish_allow.json'), encoding='utf-8'))
files = [f for f in subprocess.run(['git', 'ls-files', '-z'], capture_output=True).stdout.decode('utf-8').split('\0') if f]
bad, let = [], []


def look(name, data):
    hits = sorted({m.group(0).decode('ascii', 'replace') for m in pat.finditer(data)})
    if hits:
        only_word = all(h.lower() == 'appdata' for h in hits)
        (let if only_word and name in allow else bad).append((name, ', '.join(hits)))


for f in files:
    if re.search(r'(^|/)books/|(^|/)private/|research/deck_text|quote_hits|make\.sh$|(^|/)qa/', f): bad.append((f, 'must not be tracked'))
    if f in ('tools/prepublish_check.py', 'tools/prepublish_allow.json'): continue
    if f.endswith('.pptx'):
        with zipfile.ZipFile(f) as z:
            for n in z.namelist(): look(f + '!' + n, z.read(n))
    else:
        with open(f, 'rb') as h: look(f, h.read())
for name, why in bad: sys.stdout.buffer.write(('%s\t%s\n' % (name, why)).encode('utf-8'))
for name, why in let: sys.stdout.buffer.write(('allowed\t%s\t%s\n' % (name, allow[name])).encode('utf-8'))
sys.stdout.buffer.write(('files %d problems %d allowed %d\n' % (len(files), len(bad), len(let))).encode('utf-8'))

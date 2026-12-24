# site/b/index.json : where each hand-made building stands. Only slugs with a module are listed.
import json,glob,os
o={}
for f in sorted(glob.glob('ref/*/*/data.json')):
    d=json.load(open(f))
    if os.path.exists(f'site/b/{d["slug"]}.js'):o[d['slug']]=[d['idx'],*d['centroid'],d['angle_deg'],d['base_elev'],*[v for p in d['poly'] for v in p]]
json.dump(o,open('site/b/index.json','w'),separators=(',',':'))

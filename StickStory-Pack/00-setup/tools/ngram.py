import re,itertools,sys
from collections import defaultdict
V={'jensen':['guion_born/script_jensen_EN_draft.txt'],'buffett':['guion_buffett/script_v2_EN_elevenlabs.txt'],
'cines':['guion_cines/script_cines_EN_final.txt'],'machines':['guion_maquinas/script_machines_EN_draft.txt'],
'8machines':['guion_maquinas_dormir/script_8machines_EN_elevenlabs_part1.txt','guion_maquinas_dormir/script_8machines_EN_elevenlabs_part2.txt'],
'olvidados':['guion_olvidados/script_10forgotten_EN_clean.txt'],'moneda':['guion_whatif_moneda/script_whatif_one_currency_EN.txt']}
N=6;grams={}
for k,fs in V.items():
    t=' '.join(open(f).read() for f in fs); t=re.sub(r'\[[^\]]*\]',' ',t).lower()
    w=re.findall(r"[a-z0-9'$%]+",t); grams[k]=set(tuple(w[i:i+N]) for i in range(len(w)-N+1))
where=defaultdict(set)
for k,g in grams.items():
    for x in g: where[x].add(k)
shared={x:s for x,s in where.items() if len(s)>=2}
print("pares con frases de 6 palabras compartidas:")
for a,b in itertools.combinations(V,2):
    c=len(grams[a]&grams[b])
    if c: print(f"  {a} / {b}: {c}")
print("\nfrases repetidas en 3+ videos o ejemplos:")
for x,s in sorted(shared.items(),key=lambda z:-len(z[1]))[:25]: print(' ',len(s),' '.join(x),sorted(s))

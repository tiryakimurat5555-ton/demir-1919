# python3 ekle.py dil < satırlar (anahtar<TAB>çeviri, yüklemde "P " öneki); ek2'ye ve <dil>.tsv'ye yazar
import sys
import os; R=os.path.dirname(os.path.abspath(__file__))+'/'; D=sys.argv[1]
t=open(R+D+'.tsv').read().split('\n'); e=open(R+'ek2.txt').read().split('\n')
T={}
for l in t:
  if l: k,c=l.split('\t'); T[k]=c
for l in sys.stdin.read().split('\n'):
  if not l: continue
  k,c=l.split('\t')
  if k not in e: e=[x for x in e if x]+[k]
  T[k[2:] if k.startswith('P ') else k]=c
open(R+D+'.tsv','w').write('\n'.join(a+'\t'+b for a,b in T.items())+'\n'); open(R+'ek2.txt','w').write('\n'.join(x for x in e if x)+'\n')

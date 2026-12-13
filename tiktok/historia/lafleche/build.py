import json, subprocess
names = 'mayo burger burger2 cadillac2 whitehouse billet5 coin2 poele cordon gaz elysee2 elysee3 bercy2 billets liasse an_hemi euro_coins drapeau'.split()
P = {k: ['WIKIMEDIA COMMONS', .5, .45] for k in names}
A = {'acc': ['Accroche-toi', 2], 'n1t': ['Et', 4.8], 'r5': ['Numéro', 6.5], 'rem': ['Remplacée…', 8.8], 'r4': ['Numéro', 11.5], 'arr': ['Il', 14], 'states': ['Je', 16], 'r3': ['Numéro', 17.5], 'deux': ['Deux', 20.5], 'gris': ['un', 22.5], 'r2': ['Numéro', 23.8], 'banq': ['Les', 27.3], 'rends': ['Tu', 30.2], 'r1': ['numéro', 31], 'poele': ['Une', 33.9], 'fro': ['fromage', 36.3], 'trop': ['Et', 38], 'bon': ['C\'est', 39.8], 'vote': ['Alors,', 40.8], 'abo': ['Like,', 45.8]}
S = [
 dict(at=0, big='LA FLÈCHE 92', sub='PRÉSIDENT ?!', hookpill='TOP 5 · ATTENDS LE N°1', photos=['elysee2', 'mayo', 'cadillac2', 'burger'], cyc=.6, emoji=[['🇫🇷', 870, 470, 140, .2], ['😂', 200, 1080, 170, .5]]),
 dict(at='acc', big='TOP 5', sub='CE QUI CHANGERAIT', intro=1, photos=['elysee3', 'drapeau'], emoji=[['🖐️', 860, 520, 150, .1]]),
 dict(at='n1t', stamp='LE N°1 = DINGUERIE', scol='lime', photos=['burger2', 'elysee2'], emoji=[['🤯', 540, 900, 200, .1]]),
 dict(at='r5', chap=[1, 5, 'NUMÉRO 5'], big='LA MALLETTE', sub='DU PRÉSIDENT…', photos=['elysee2', 'an_hemi'], emoji=[['💼', 540, 1000, 230, .15]]),
 dict(at='rem', quote='SACOCHE|MAYONNAISE !', qy=1050, photos=['mayo', 'burger'], emoji=[['🥫', 190, 1490, 150, .1], ['😂', 890, 1490, 150, .35]]),
 dict(at='r4', chap=[2, 5, 'NUMÉRO 4'], big='VOYAGE OFFICIEL', sub='DIRECTION LES USA', photos=['whitehouse', 'cadillac2'], emoji=[['✈️', 540, 1000, 200, .1], ['🇺🇸', 860, 470, 130, .3]]),
 dict(at='arr', big='EN CABRIOLET', sub='CHEVEUX AU VENT', photos=['cadillac2', 'whitehouse'], emoji=[['😎', 540, 1020, 220, .15]]),
 dict(at='states', quote='JE SUIS UN MEC|DES STATES !', qy=1050, photos=['cadillac2', 'whitehouse'], emoji=[['🇺🇸', 200, 1490, 140, .2], ['🚗', 880, 1490, 140, .4]]),
 dict(at='r3', chap=[3, 5, 'NUMÉRO 3'], big='LE BUDGET', sub='IL COMPTE TOUT LUI-MÊME', photos=['bercy2', 'euro_coins'], emoji=[['🧮', 540, 1020, 210, .15]]),
 dict(at='deux', value='2 + 2 + 1', unit='DEUX PIÈCES DE 2, UNE PIÈCE DE 1', photos=['euro_coins', 'coin2'], emoji=[['🪙', 180, 1080, 150, .1], ['🪙', 900, 1080, 150, .3]]),
 dict(at='gris', quote='UN BILLET GRIS.|T’AS CAPTÉ ?', qy=1050, photos=['billet5', 'euro_coins'], emoji=[['🤑', 540, 1490, 170, .3]]),
 dict(at='r2', chap=[4, 5, 'NUMÉRO 2'], value='3 000', unit='MILLIARDS D’€ DE DETTE', src='INSEE', photos=['billets', 'bercy2'], emoji=[['😱', 540, 1010, 200, .3]]),
 dict(at='banq', big='LES BANQUES', sub='VIENNENT RÉCLAMER…', photos=['liasse', 'billets'], emoji=[['🏦', 540, 1020, 210, .15]]),
 dict(at='rends', quote='TU RENDS|L’ARGENT ?', qy=1050, photos=['liasse', 'billets'], emoji=[['💸', 190, 1490, 160, .15], ['🤨', 890, 1490, 160, .35]]),
 dict(at='r1', chap=[5, 5, 'NUMÉRO 1'], big='DÎNER À L’ÉLYSÉE', sub='PAS DE CAVIAR', photos=['elysee3', 'elysee2'], emoji=[['🍽️', 540, 1020, 210, .15], ['🚫', 860, 470, 120, .4]]),
 dict(at='poele', big='LES CHOSES SIMPLES', sub='POÊLE · CORDON BLEU · GAZINIÈRE', photos=['poele', 'cordon', 'gaz'], cyc=.55, emoji=[['🍳', 540, 1040, 210, .1]]),
 dict(at='fro', big='FROMAGE', sub='HAMBURGER', photos=['burger2', 'burger'], emoji=[['🧀', 200, 1060, 180, .05], ['🍔', 880, 1060, 180, .25]]),
 dict(at='trop', big='TOUS LES PRÉSIDENTS', sub='DU MONDE ENTIER…', photos=['elysee2', 'cordon'], emoji=[['🌍', 540, 1020, 200, .1]]),
 dict(at='bon', quote='C’EST TROP BON !', qy=1050, photos=['burger', 'cordon'], emoji=[['🤤', 200, 1490, 170, .15], ['🔥', 880, 1490, 170, .3]]),
]
for i, s in enumerate(S): s.setdefault('kind', 'auto'); s['dir'] = i % 2; s['photo'] = s['photos'][0]
S.append(dict(at='vote', kind='vote', photo='elysee2', photos=['elysee2', 'mayo', 'cadillac2', 'burger'], q='LA FLÈCHE PRÉSIDENT : OUI OU NON ?', oui=.7, dir=1))
dur = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'voice/voix_final.wav'])) + .35, 2)
json.dump(dict(dur=dur, tag='HUMOUR · ET SI… PRÉSIDENT', photos=P, anchors=A, scenes=S), open('episode.json', 'w'), ensure_ascii=False); print('ok', dur)

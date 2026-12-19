import json
P = {k: ['WIKIMEDIA COMMONS', .5, .4] for k in 'michou michou23 inox1 everest1 everest2 matignon menottes ballroom mairie elysee2 elysee3 an_hemi bourbon_n2 billets liasse bercy2 drapeau rn_belfort'.split()}
P['michou'][2] = .3; P['michou23'][2] = .35; P['inox1'][2] = .35; P['everest1'][2] = .3; P['menottes'][2] = .5
A = {'top': ['Top', 3.5], 'r5': ['Numéro', 4.5], 'parr': ['et', 8.8], 'pas': ['Pas', 10], 'r4': ['Numéro', 12], 'voeux': ['Ses', 15], 'r3': ['Numéro', 18.5], 'gauche': ['Et', 22.3], 'r2': ['Numéro', 25.5], 'everest': ['Il', 29], 'dette': ['La', 30], 'r1': ['Numéro', 32], 'coh': ['La', 35.2], 'vote': ['Alors,', 36.9], 'abo': ['Like,', 42]}
S = [
 dict(at=0, big='MICHOU PRÉSIDENT ?', sub='PLUS LOGIQUE QUE TU CROIS', hookpill='PARODIE · TOP 5', photos=['michou23', 'elysee2', 'michou', 'elysee3'], cyc=.7),
 dict(at='top', big='TOP 5', sub='POURQUOI ÇA MARCHERAIT', intro=1, photos=['michou', 'drapeau']),
 dict(at='r5', chap=[1, 5, 'RAISON 5'], value='25', unit='ANS · MINIMUM LÉGAL : 18', photos=['michou23', 'elysee2']),
 dict(at='parr', big='500 PARRAINAGES', sub='SIGNÉS PAR DES ÉLUS', photos=['mairie', 'bourbon_n2']),
 dict(at='pas', stamp='500 MAIRES ≠ 500 LIKES', scol='lime', photos=['mairie', 'an_hemi']),
 dict(at='r4', chap=[2, 5, 'RAISON 4'], value='10 M', unit='D’ABONNÉS YOUTUBE', src='OUEST-FRANCE', photos=['michou', 'michou23']),
 dict(at='voeux', big='VŒUX DU 31/12', sub='PLUS DE VUES QUE L’HÉMICYCLE', photos=['elysee3', 'an_hemi']),
 dict(at='r3', chap=[3, 5, 'RAISON 3'], big='3E À DALS', sub='DANSE AVEC LES STARS · 2021', photos=['ballroom', 'michou']),
 dict(at='gauche', stamp='GAUCHE ↔ RN : FAUT DANSER', photos=['an_hemi', 'rn_belfort', 'bourbon_n2']),
 dict(at='r2', chap=[4, 5, 'RAISON 2'], big='PREMIER MINISTRE', sub='INOXTAG', photos=['inox1', 'matignon']),
 dict(at='everest', big='L’EVEREST ✓', sub='8 849 MÈTRES', photos=['everest1', 'everest2']),
 dict(at='dette', stamp='LA DETTE ? UNE COLLINE', scol='lime', photos=['billets', 'bercy2', 'liasse']),
 dict(at='r1', chap=[5, 5, 'RAISON 1'], big='24H MENOTTÉ', sub='À UN POTE', photos=['menottes', 'michou']),
 dict(at='coh', big='COHABITATION', sub='IL CONNAÎT DÉJÀ', photos=['matignon', 'elysee2']),
]
for i, s in enumerate(S): s.setdefault('kind', 'auto'); s['dir'] = i % 2; s['photo'] = s['photos'][0]
S.append(dict(at='vote', kind='vote', photo='michou23', photos=['michou23', 'elysee3', 'michou'], q='MICHOU PRÉSIDENT : OUI OU NON ?', oui=.62, dir=1))
dur = round(float(__import__('subprocess').check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'voice/voix_final.wav'])) + .35, 2)
json.dump(dict(dur=dur, tag='PARODIE · ET SI… PRÉSIDENT', photos=P, anchors=A, scenes=S), open('episode.json', 'w'), ensure_ascii=False); print('ok', dur)

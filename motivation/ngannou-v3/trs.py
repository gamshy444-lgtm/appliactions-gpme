def cuts(shots,m):
    """transitions: (temps, type, direction) hors rafale"""
    out=[]; d=1
    for a,b in zip(shots,shots[1:]):
        t=b[0]
        if m["burst"]+1e-3<t<m["bend"]-1e-3: continue
        if b[2]=="black": out.append((t,"cut",0)); continue
        if a[2]=="black": out.append((t,"open",0)); continue
        if abs(t-m["champ"])<1e-3: out.append((t,"slam",0)); continue
        if (a[2]=="face")!=(b[2]=="face"): out.append((t,"whip",d)); d=-d
        else: out.append((t,"zoom",0))
    return out

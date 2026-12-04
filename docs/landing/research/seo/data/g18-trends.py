import json, time, sys, urllib.parse, http.cookiejar, urllib.request, os
cj = http.cookiejar.CookieJar()
op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj), urllib.request.ProxyHandler())
op.addheaders=[('User-Agent','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'),('Accept-Language','en-US,en;q=0.9')]
op.open("https://trends.google.com/trends/?geo=EG").read()
def get(url):
    for i in range(4):
        try:
            r = op.open(url, timeout=60).read().decode()
            return json.loads(r[r.index('\n')+1:] if r.startswith(')]}') else r[5:])
        except urllib.error.HTTPError as e:
            print("HTTP", e.code, file=sys.stderr); time.sleep(120*(i+1))
    return None
def explore(items, time_="today 5-y"):
    req={"comparisonItem":[{"keyword":k,"geo":g,"time":time_} for k,g in items],"category":0,"property":""}
    u="https://trends.google.com/trends/api/explore?hl=en-US&tz=0&req="+urllib.parse.quote(json.dumps(req,ensure_ascii=False))
    return get(u)
def widget(w, kind):
    base={"TIMESERIES":"multiline","GEO_MAP":"comparedgeo","RELATED_QUERIES":"relatedsearches"}[kind]
    u=f"https://trends.google.com/trends/api/widgetdata/{base}?hl=en-US&tz=0&req="+urllib.parse.quote(json.dumps(w["request"],ensure_ascii=False))+"&token="+w["token"]
    return get(u)
def run(name, items, rel=False, time_="today 5-y"):
    out={"name":name,"items":items,"time":time_}
    e=explore(items,time_); time.sleep(40)
    if not e: out["error"]="explore failed"; return out
    for w in e["widgets"]:
        if w["id"]=="TIMESERIES":
            d=widget(w,"TIMESERIES"); time.sleep(40)
            if d:
                tl=d["default"]["timelineData"]
                out["averages"]=d["default"].get("averages")
                n=len(items); 
                out["mean"]=[round(sum(p["value"][i] for p in tl)/len(tl),2) for i in range(n)]
                last=tl[-52:] if len(tl)>60 else tl[-12:]
                out["mean_last12m"]=[round(sum(p["value"][i] for p in last)/len(last),2) for i in range(n)]
                out["zero_points"]=[sum(1 for p in tl if p["value"][i]==0) for i in range(n)]
                out["points"]=len(tl)
        if w["id"]=="GEO_MAP" and len(items)==1 and items[0][1]=="":
            w["request"]["resolution"]="COUNTRY"
            d=widget(w,"GEO_MAP"); time.sleep(40)
            if d:
                out["geo"]=[(g["geoName"],g["value"][0]) for g in d["default"]["geoMapData"] if g["value"][0]>0][:25]
        if rel and w["id"].startswith("RELATED_QUERIES"):
            d=widget(w,"RELATED_QUERIES"); time.sleep(40)
            if d:
                kw=w["request"]["restriction"].get("complexKeywordsRestriction",{}).get("keyword",[{}])[0].get("value")
                lists=d["default"]["rankedList"]
                out.setdefault("related",{})[kw]={"top":[(q["query"],q["value"]) for q in lists[0]["rankedKeyword"][:15]],"rising":[(q["query"],q.get("formattedValue")) for q in lists[1]["rankedKeyword"][:10]]}
    return out
if __name__=="__main__":
    jobs=json.load(open(sys.argv[1]))
    res=[]
    for j in jobs:
        r=run(j["name"],[tuple(x) for x in j["items"]],j.get("rel",False),j.get("time","today 5-y"))
        print(json.dumps(r,ensure_ascii=False)); sys.stdout.flush(); res.append(r)

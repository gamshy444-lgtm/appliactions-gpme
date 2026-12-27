import asyncio, certifi, sys
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"   # proxy CA
import edge_tts, edge_tts.communicate as c
if hasattr(c, "certifi"): c.certifi.where = certifi.where
import ssl; c._SSL_CTX = ssl.create_default_context(cafile=certifi.where()) if hasattr(c, "_SSL_CTX") else None
async def main():
    t = open("texte.txt").read()
    for v in ["fr-FR-VivienneMultilingualNeural", "fr-FR-EloiseNeural"]:
        await edge_tts.Communicate(t, v, rate="+16%").save(f"cookie_{v}.mp3"); print("ok", v)
asyncio.run(main())

"""Exécution d'un agent = un vrai appel modèle indépendant via le CLI `claude -p`.

Chaque appel est un processus séparé, sans mémoire partagée avec les autres agents :
prompt système propre, outils propres, sortie JSON contrainte par schéma.
Isolation : `--setting-sources=` (aucun réglage/hook hérité), `--strict-mcp-config`
(aucun serveur MCP), `--no-session-persistence`, répertoire de travail vide.
"""
import json
import subprocess
import tempfile
import time


class AgentError(RuntimeError):
    pass


class ClaudeCLI:
    def __init__(self, cli="claude", timeout_s=420, retries=2, log=print):
        self.cli, self.timeout_s, self.retries, self.log = cli, timeout_s, retries, log
        self.workdir = tempfile.mkdtemp(prefix="studio_agent_")

    def __call__(self, agent, system, user, schema, model, tools=()):
        cmd = [self.cli, "-p", "--setting-sources=", "--strict-mcp-config", "--no-session-persistence",
               "--system-prompt", system, "--model", model, "--output-format", "json",
               "--json-schema", json.dumps(schema, ensure_ascii=False),
               "--tools", ",".join(tools)]
        last = None
        for attempt in range(self.retries + 1):
            t0 = time.time()
            try:
                p = subprocess.run(cmd, input=user, capture_output=True, text=True,
                                   timeout=self.timeout_s, cwd=self.workdir)
                out = json.loads(p.stdout) if p.stdout.strip() else {}
                data = out.get("structured_output")
                if p.returncode == 0 and not out.get("is_error") and isinstance(data, dict):
                    return data, {"model": model, "cost_usd": out.get("total_cost_usd", 0.0),
                                  "seconds": round(time.time() - t0, 1), "attempts": attempt + 1}
                last = f"rc={p.returncode} is_error={out.get('is_error')} " \
                       f"result={str(out.get('result'))[:300]!r} stderr={p.stderr[-300:]!r}"
            except subprocess.TimeoutExpired:
                last = f"timeout après {self.timeout_s}s"
            except json.JSONDecodeError as e:
                last = f"sortie non JSON : {e}"
            self.log(f"  ! {agent} tentative {attempt + 1} échouée : {last}")
            time.sleep(5 * 2 ** attempt)
        raise AgentError(f"{agent} : échec après {self.retries + 1} tentatives ({last})")

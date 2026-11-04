#!/usr/bin/env python3
"""Garante projeto «Labore RH» no Super Productivity e sincroniza o manifesto."""
from __future__ import annotations

import json
import os
import secrets
import subprocess
import sys
import urllib.error
import urllib.request

MANIFEST = os.path.join(
    os.path.dirname(__file__), "..", ".gemini", "super-productivity.json"
)
TOKEN_PATH = os.path.expanduser(
    "~/.var/app/com.super_productivity.SuperProductivity/config/superProductivity/local-rest-api-token"
)
API = "http://127.0.0.1:3876"
SYNC = "/var/home/fernando/.gemini/antigravity-cli/sp_sync.py"
BACKUP_DIR = os.path.expanduser(
    "~/.var/app/com.super_productivity.SuperProductivity/config/superProductivity/backups"
)


def api(method: str, path: str, body: dict | None = None) -> dict:
    token = open(TOKEN_PATH, encoding="utf-8").read().strip()
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        API + path,
        data=data,
        method=method,
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode())


def find_project(title: str) -> dict | None:
    res = api("GET", "/projects")
    t = title.strip().lower()
    for p in res.get("data", []):
        if p.get("title", "").strip().lower() == t:
            return p
    return None


def new_project_id() -> str:
    alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-"
    return "".join(secrets.choice(alphabet) for _ in range(21))


def write_import_payload(project_id: str, title: str) -> str:
    import glob
    import copy

    files = sorted(glob.glob(os.path.join(BACKUP_DIR, "*.json")))
    if not files:
        raise SystemExit("Nenhum backup do Super Productivity encontrado.")
    with open(files[-1], encoding="utf-8") as f:
        data = json.load(f)

    lar = data["project"]["entities"].get("0JKpKSNr-2ywpImNPFUxk")
    if not lar:
        raise SystemExit("Template de projeto (Lar dos Velhinhos) não encontrado no backup.")

    proj = copy.deepcopy(lar)
    proj.update(
        {
            "id": project_id,
            "title": title,
            "icon": "groups",
            "taskIds": [],
            "backlogTaskIds": [],
            "noteIds": [],
            "theme": {
                **proj.get("theme", {}),
                "primary": "#091e3a",
                "accent": "#E16302",
            },
        }
    )
    data["project"]["entities"][project_id] = proj
    if project_id not in data["project"]["ids"]:
        data["project"]["ids"].append(project_id)
    tree = data.setdefault("menuTree", {}).setdefault("projectTree", [])
    if project_id not in tree:
        tree.append(project_id)

    out = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", ".gemini", "sp-import-labore-rh.json")
    )
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)
    return out


def main() -> int:
    with open(MANIFEST, encoding="utf-8") as f:
        manifest = json.load(f)
    title = manifest.get("title", "Labore RH")

    try:
        api("GET", "/health")
    except (urllib.error.URLError, urllib.error.HTTPError):
        subprocess.Popen(
            ["flatpak", "run", "com.super_productivity.SuperProductivity"],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )
        print("Super Productivity iniciado; aguarde alguns segundos e rode este script de novo.")
        return 2

    existing = find_project(title)
    if existing:
        manifest["projectId"] = existing["id"]
        with open(MANIFEST, "w", encoding="utf-8") as f:
            json.dump(manifest, f, indent=2, ensure_ascii=False)
        print(f"Projeto encontrado: {title} ({existing['id']})")
    else:
        pid = new_project_id()
        import_path = write_import_payload(pid, title)
        print(
            f"Projeto «{title}» ainda não existe no app.\n"
            f"Importe o backup mesclado:\n"
            f"  Super Productivity → Settings → Sync & Backup → Import from file\n"
            f"  Arquivo: {import_path}\n"
            f"(Isso mescla o projeto novo ao seu banco local; Dropbox sync propagará depois.)\n"
            "Depois rode novamente este script para sincronizar as tarefas do manifesto."
        )
        return 3

    rc = subprocess.call(
        [sys.executable, SYNC, "--manifest", os.path.abspath(MANIFEST), "--prune"]
    )
    return rc


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Deploy the site to GoDaddy over FTPS.

Usage:
    npm run deploy:godaddy

Reads FTP credentials from .env.deploy in the project root and
mirrors the build/ folder to the server's document root.
The remote 'docs' folder is left untouched.
"""
from ftplib import FTP_TLS, error_perm
from pathlib import Path
import os
import sys

ROOT = Path(__file__).resolve().parent.parent
BUILD = ROOT / "build"
PRESERVE = {"docs", ".ftpquota", ".easyssl_backup", ".", ".."}


def load_env() -> dict:
    env_file = ROOT / ".env.deploy"
    if not env_file.exists():
        sys.exit(".env.deploy not found. Create it with FTP_HOST/FTP_USER/FTP_PASS.")
    env = {}
    for line in env_file.read_text().splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, _, value = line.partition("=")
            env[key.strip()] = value.strip()
    return env


def rm_tree(ftp: FTP_TLS, path: str) -> None:
    try:
        names = ftp.nlst(path)
    except error_perm:
        return
    for name in names:
        if name.split("/")[-1] in (".", ".."):
            continue
        try:
            ftp.delete(name)
        except error_perm:
            rm_tree(ftp, name)
    try:
        ftp.rmd(path)
    except error_perm:
        pass


def main() -> None:
    if not BUILD.is_dir():
        sys.exit("build/ is missing. Run first: BASE_PATH='' npm run build")

    env = load_env()
    ftp = FTP_TLS(timeout=30)
    ftp.connect(env["FTP_HOST"], 21)
    ftp.auth()
    ftp.prot_p()
    ftp.login(env["FTP_USER"], env["FTP_PASS"])
    print("FTP connection established:", env["FTP_HOST"])

    # Remove old files (except entries in PRESERVE)
    for name in ftp.nlst():
        short = name.split("/")[-1]
        if short in PRESERVE:
            continue
        try:
            ftp.delete(name)
        except error_perm:
            rm_tree(ftp, name)
    print("Old files removed")

    count = 0
    for local_dir, _, files in os.walk(BUILD):
        rel = os.path.relpath(local_dir, BUILD)
        if rel != ".":
            try:
                ftp.mkd(rel)
            except error_perm:
                pass
        for fname in files:
            if fname == ".DS_Store":
                continue
            remote = fname if rel == "." else f"{rel}/{fname}"
            with open(os.path.join(local_dir, fname), "rb") as fh:
                ftp.storbinary(f"STOR {remote}", fh)
            count += 1
            if count % 50 == 0:
                print(f"  {count} files uploaded...")

    print(f"Done: {count} files uploaded")
    ftp.quit()


if __name__ == "__main__":
    main()

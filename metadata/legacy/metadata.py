#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""Write metadata.csv for the files under a folder.

Usage:
    uv run metadata/legacy/metadata.py <folder>

Writes (overwriting) <folder>/metadata.csv with columns:

    path,btime,mtime,atime,ctime

    path   path relative to <folder>, "/"-separated, no "./" prefix,
           sorted by path
    times  UTC timestamps (epoch seconds, integer)

Files are listed the way `rg --files` lists them: recursive, honoring
.gitignore, skipping hidden files. btime (file creation time) is left empty
where the kernel/filesystem does not provide it.
"""

from __future__ import annotations

import csv
import ctypes
import os
import subprocess
import sys
from pathlib import Path
from typing import Optional

OUTPUT_NAME = "metadata.csv"
FIELDS = ("path", "btime", "mtime", "atime", "ctime")

# statx(2), used for btime on Linux (CPython does not expose st_birthtime here).
AT_FDCWD = -100
AT_SYMLINK_NOFOLLOW = 0x100
STATX_BTIME = 0x800
STATX_ALL_BASIC_AND_BTIME = 0xFFF
STATX_SIZE = 256


class _StatxTimestamp(ctypes.Structure):
    _fields_ = [
        ("tv_sec", ctypes.c_int64),
        ("tv_nsec", ctypes.c_uint32),
        ("_reserved", ctypes.c_int32),
    ]


class _Statx(ctypes.Structure):
    _fields_ = [
        ("stx_mask", ctypes.c_uint32),
        ("stx_blksize", ctypes.c_uint32),
        ("stx_attributes", ctypes.c_uint64),
        ("stx_nlink", ctypes.c_uint32),
        ("stx_uid", ctypes.c_uint32),
        ("stx_gid", ctypes.c_uint32),
        ("stx_mode", ctypes.c_uint16),
        ("_spare0", ctypes.c_uint16),
        ("stx_ino", ctypes.c_uint64),
        ("stx_size", ctypes.c_uint64),
        ("stx_blocks", ctypes.c_uint64),
        ("stx_attributes_mask", ctypes.c_uint64),
        ("stx_atime", _StatxTimestamp),
        ("stx_btime", _StatxTimestamp),
        ("stx_ctime", _StatxTimestamp),
        ("stx_mtime", _StatxTimestamp),
        ("stx_rdev_major", ctypes.c_uint32),
        ("stx_rdev_minor", ctypes.c_uint32),
        ("stx_dev_major", ctypes.c_uint32),
        ("stx_dev_minor", ctypes.c_uint32),
        ("stx_mnt_id", ctypes.c_uint64),
        ("stx_dio_mem_align", ctypes.c_uint32),
        ("stx_dio_offset_align", ctypes.c_uint32),
        # pad to the kernel's fixed 256-byte struct statx ABI: the syscall
        # always writes the full 256 bytes into the buffer.
        ("__spare3", ctypes.c_uint64 * 12),
    ]


def _load_statx():
    """Return a statx(path) helper on Linux, else None."""
    try:
        fn = ctypes.CDLL(None, use_errno=True).statx
    except (OSError, AttributeError):
        return None
    if ctypes.sizeof(_Statx) != STATX_SIZE:
        return None

    def statx(path: bytes) -> Optional[_Statx]:
        buf = _Statx()
        rc = fn(
            AT_FDCWD,
            path,
            AT_SYMLINK_NOFOLLOW,
            STATX_ALL_BASIC_AND_BTIME,
            ctypes.byref(buf),
        )
        if rc != 0 or not buf.stx_mask & STATX_BTIME:
            return None
        return buf

    return statx


_STATX = _load_statx()


def birthtime(path: Path, st: os.stat_result) -> Optional[int]:
    """Creation time in epoch seconds, or None if unavailable."""
    value = getattr(st, "st_birthtime", None)  # macOS, *BSD, Windows
    if value is not None:
        return int(value)
    if _STATX is None:
        return None
    try:
        buf = _STATX(os.fsencode(path))
    except OSError:
        return None
    return buf.stx_btime.tv_sec if buf is not None else None


def list_files(folder: Path) -> list[str]:
    """Files under folder, relative paths, as `rg --files` lists them."""
    try:
        out = subprocess.run(
            ["rg", "--files"],
            cwd=folder,
            capture_output=True,
            encoding="utf-8",
            errors="surrogateescape",
        )
    except FileNotFoundError:
        raise SystemExit("error: rg (ripgrep) is not installed")
    if out.returncode not in (0, 1):  # 0 = files, 1 = no files
        raise SystemExit(f"error: rg --files failed: {out.stderr.strip()}")
    return [p for p in out.stdout.split("\n") if p]


def rows(folder: Path):
    entries = []
    for rel in sorted(list_files(folder)):
        if rel == OUTPUT_NAME:
            continue
        full = folder / rel
        try:
            st = full.lstat()
        except OSError:
            continue
        entries.append(
            {
                "path": rel,
                "btime": birthtime(full, st),
                "mtime": int(st.st_mtime),
                "atime": int(st.st_atime),
                "ctime": int(st.st_ctime),
            }
        )
    return entries


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print(f"usage: {Path(argv[0]).name} <folder>", file=sys.stderr)
        return 2

    folder = Path(argv[1])
    if not folder.is_dir():
        print(f"error: not a directory: {folder}", file=sys.stderr)
        return 1

    with (folder / OUTPUT_NAME).open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=FIELDS)
        writer.writeheader()
        for entry in rows(folder):
            writer.writerow({k: ("" if v is None else v) for k, v in entry.items()})
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))

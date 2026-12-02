#!/usr/bin/env python3
"""Ubah PPT/PPTX dosen menjadi PDF (supaya bisa dibaca Antigravity/Claude seperti PDF lain di folder ini).
Memakai aplikasi Keynote di Mac lewat AppleScript (tidak perlu LibreOffice).

Pakai:
  python3 build/konversi_ppt_ke_pdf.py                      # ubah SEMUA .ppt/.pptx di folder induk yang belum punya PDF
  python3 build/konversi_ppt_ke_pdf.py "12. Pem.lab.kelainan hipersensitivitas.pptx"   # satu file
  python3 build/konversi_ppt_ke_pdf.py --paksa              # timpa PDF yang sudah ada

Keluaran: <nama file>.pdf di folder yang sama dengan PPT (file asli tidak diubah).
Catatan: Keynote kadang menampilkan dialog "font tidak ada"; skrip ini menunggu sampai ~5 menit per file.
Pertama kali dijalankan, macOS meminta izin "Otomasi" (Terminal/Claude boleh mengendalikan Keynote): pilih Izinkan.
"""
import os, sys, subprocess, glob, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))     # catatan-interaktif/
FOLDER = os.path.dirname(ROOT)                                          # folder kuliah (berisi PPT/PDF dosen)
SCRIPT = '''on run argv
  set src to item 1 of argv
  set dst to item 2 of argv
  tell application "Keynote"
    set d to open (POSIX file src)
    delay 2
    export d to (POSIX file dst) as PDF
    close d saving no
  end tell
end run
'''

def konversi(src, paksa=False):
    dst = os.path.splitext(src)[0] + ".pdf"
    if os.path.exists(dst) and not paksa:
        return "lewati (PDF sudah ada)"
    with tempfile.NamedTemporaryFile("w", suffix=".scpt", delete=False) as f:
        f.write(SCRIPT); sp = f.name
    try:
        r = subprocess.run(["osascript", sp, src, dst], capture_output=True, text=True, timeout=300)
    except subprocess.TimeoutExpired:
        return "GAGAL: waktu habis (cek apakah Keynote menampilkan dialog)"
    finally:
        os.unlink(sp)
    if r.returncode != 0 or not os.path.exists(dst):
        return "GAGAL: " + (r.stderr.strip() or r.stdout.strip())[:300]
    return "ok  %.1f MB" % (os.path.getsize(dst) / 1e6)

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    paksa = "--paksa" in sys.argv
    files = [a if os.path.isabs(a) else os.path.join(FOLDER, a) for a in args] or \
            sorted(glob.glob(os.path.join(FOLDER, "*.ppt")) + glob.glob(os.path.join(FOLDER, "*.pptx")))
    for f in files:
        print(os.path.basename(f), "->", konversi(f, paksa), flush=True)

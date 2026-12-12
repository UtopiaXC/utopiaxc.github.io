const e=`"""Download the VTube Studio conversion kit for this export package into ./vts-kit/.\r
\r
    python get-vts-kit.py\r
\r
The kit is a separate project: https://github.com/BEIzzI-awa/langcore-vts-kit (MIT licence).\r
This script fetches one fixed release of it (about 50 KB), checks its SHA-256 and unpacks it next\r
to this file. It needs Python 3.9+ and nothing else, and changes nothing outside this folder.\r
The kit itself runs on Windows only.\r
"""\r
import hashlib\r
import io\r
import sys\r
import urllib.request\r
import zipfile\r
from pathlib import Path\r
\r
KIT_VERSION = "0.1.0"\r
KIT_URL = f"https://github.com/BEIzzI-awa/langcore-vts-kit/releases/download/v{KIT_VERSION}/langcore-vts-kit-{KIT_VERSION}.zip"\r
KIT_SHA256 = "bd0c6ae40d25957ae33357b913bdd1d3b89e5ab1a29bb35215b274f5db371a8f"\r
\r
for stream in (sys.stdout, sys.stderr):\r
    try:\r
        stream.reconfigure(encoding="utf-8", errors="replace")\r
    except Exception:\r
        pass\r
\r
here = Path(__file__).resolve().parent\r
kit = here / "vts-kit"\r
if kit.exists():\r
    have = (kit / "VERSION").read_text(encoding="utf-8").strip() if (kit / "VERSION").is_file() else "unknown"\r
    if have == KIT_VERSION:\r
        print(f"vts-kit {KIT_VERSION} is already here. Next: read vts-kit/AGENTS.md")\r
        sys.exit(0)\r
    sys.exit(f"vts-kit/ already exists (version {have}); this package expects {KIT_VERSION}. "\r
             "Rename or remove that folder, then run this script again.")\r
\r
print(f"downloading {KIT_URL}")\r
request = urllib.request.Request(KIT_URL, headers={"User-Agent": "get-vts-kit"})\r
try:\r
    with urllib.request.urlopen(request, timeout=60) as response:\r
        data = response.read()\r
except Exception as exc:\r
    sys.exit(f"download failed: {exc}\\nCheck the network connection, or download the file by hand from\\n"\r
             f"https://github.com/BEIzzI-awa/langcore-vts-kit/releases/tag/v{KIT_VERSION} and unzip it here.")\r
digest = hashlib.sha256(data).hexdigest()\r
if digest != KIT_SHA256:\r
    sys.exit(f"SHA-256 mismatch, nothing was unpacked.\\n  expected {KIT_SHA256}\\n  got      {digest}")\r
\r
with zipfile.ZipFile(io.BytesIO(data)) as archive:\r
    for name in archive.namelist():\r
        if not name.startswith("vts-kit/") or ".." in Path(name).parts:\r
            sys.exit(f"unexpected path in the archive, nothing was unpacked: {name}")\r
    archive.extractall(here)\r
print(f"unpacked vts-kit {KIT_VERSION} into {kit}\\nNext: read vts-kit/AGENTS.md from start to finish and follow it.")\r
`;export{e as default};

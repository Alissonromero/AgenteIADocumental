"""Metadata-only inventory; never loads app settings, credentials or documents."""
import importlib.metadata as metadata
import importlib.util
import json
import os
from pathlib import Path
import platform
import shutil
import subprocess


def os_packages():
    if shutil.which("dpkg-query"):
        return subprocess.check_output(["dpkg-query", "-W", "-f=${binary:Package}\t${Version}\n"], text=True).splitlines()
    records = Path("/lib/apk/db/installed").read_text().strip().split("\n\n")
    packages = []
    for record in records:
        fields = {line[0]: line[2:] for line in record.splitlines() if line.startswith(("P:", "V:"))}
        packages.append(fields["P"] + "\t" + fields["V"])
    return sorted(packages)


packages = dict(sorted((dist.metadata["Name"], dist.version) for dist in metadata.distributions()))
native = None
if shutil.which("tesseract"):
    binary = shutil.which("tesseract")
    native = {
        "version": subprocess.check_output([binary, "--version"], text=True).splitlines()[0],
        "linked_libraries": subprocess.check_output(["ldd", binary], text=True).splitlines(),
    }
print(json.dumps({
    "uid": os.geteuid(), "python": platform.python_version(), "packages": packages,
    "requirements": {dist.metadata["Name"]: dist.requires or [] for dist in metadata.distributions()},
    "ensurepip_present": importlib.util.find_spec("ensurepip") is not None,
    "pip_vendor_setuptools": [], "pip_vendor_pkg_resources_present": False,
    "os_packages": os_packages(),
    "native_ocr": native,
}))

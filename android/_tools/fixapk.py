"""把 aapt2 在 Windows 上写出的反斜杠路径条目规范成 '/'，并加入 classes.dex。

注意：targetSdk >= 30 时，Android 要求 resources.arsc 必须以「存储（不压缩）」方式
写入并 4 字节对齐，否则安装会报 INSTALL_PARSE_FAILED_RESOURCES_ARSC_COMPRESSED
（表现就是「无法安装」，旧系统上却能装）。所以这里对 resources.arsc 用 ZIP_STORED，
其余条目仍然 deflate。zipalign 会在签名前把存储条目补齐到 4 字节边界。
"""
import sys
import zipfile

src, dex, out = sys.argv[1], sys.argv[2], sys.argv[3]

STORED = {'resources.arsc'}

with zipfile.ZipFile(src) as zin:
    entries = [(i.filename, zin.read(i.filename)) for i in zin.infolist()]

with zipfile.ZipFile(out, 'w') as zout:
    seen = set()
    for name, data in entries:
        fixed = name.replace('\\', '/')
        if fixed in seen:
            continue
        seen.add(fixed)
        zi = zipfile.ZipInfo(fixed, date_time=(2026, 1, 1, 0, 0, 0))
        zi.compress_type = zipfile.ZIP_STORED if fixed in STORED else zipfile.ZIP_DEFLATED
        zout.writestr(zi, data)
    with open(dex, 'rb') as f:
        zi = zipfile.ZipInfo('classes.dex', date_time=(2026, 1, 1, 0, 0, 0))
        zi.compress_type = zipfile.ZIP_DEFLATED
        zout.writestr(zi, f.read())

# 自检
with zipfile.ZipFile(out) as z:
    for i in z.infolist():
        if i.filename == 'resources.arsc':
            ok = i.compress_type == zipfile.ZIP_STORED
            print('resources.arsc stored =', ok, '| offset =', i.header_offset)
            if not ok:
                raise SystemExit('resources.arsc 仍然被压缩，Android 11+ 会拒绝安装')

print('repacked', out)

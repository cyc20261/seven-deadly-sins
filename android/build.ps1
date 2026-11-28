# 七宗罪 · 暗面图鉴 —— 打包脚本（纯命令行，不依赖 Android Studio / Gradle）
# 用法：powershell -NoProfile -ExecutionPolicy Bypass -File build.ps1
# 产物：android\dist\七宗罪-1.0.2-release.apk
#
# 说明：aapt2 / d8 等原生工具不支持中文路径（会报 Illegal byte sequence / 数据无效），
#       所以 SDK 放在 C:\sins-sdk，构建在 %TEMP%\sinsbuild 下进行，最后复制回 dist。

$ErrorActionPreference = 'Stop'
$root  = 'D:\deepseek专用'
$proj  = Join-Path $root '七宗罪测评'
$app   = Join-Path $proj 'android'
$sdk   = 'C:\sins-sdk\android-sdk'
$jdk   = 'C:\sins-sdk\jdk17'
$dist  = Join-Path $app 'dist'
$ks    = Join-Path $app 'keystore\sins-release.jks'
$ksPass = 'sintest2024'
$ksAlias = 'sins'

$work  = Join-Path $env:TEMP 'sinsbuild'
$build = Join-Path $work 'build'
if (Test-Path $work) { Remove-Item $work -Recurse -Force }
New-Item -ItemType Directory -Force -Path $work, $build, (Join-Path $build 'classes'), (Join-Path $build 'dex'), (Join-Path $build 'gen'), (Join-Path $build 'assets'), $dist, (Join-Path $app 'keystore') | Out-Null

$env:JAVA_HOME = $jdk
$env:PATH = "$jdk\bin;$env:PATH"
$androidJar = Join-Path $sdk 'platforms\android-34\android.jar'
$bt = Join-Path $sdk 'build-tools\34.0.0'

function Step($msg) { Write-Host "`n=== $msg" -ForegroundColor Cyan }

# ---------- 1. 素材集中到临时目录 ----------
Step 'stage sources'
Copy-Item (Join-Path $app 'AndroidManifest.xml') $work
Copy-Item (Join-Path $app 'src') (Join-Path $work 'src') -Recurse
Copy-Item (Join-Path $app 'res') (Join-Path $work 'res') -Recurse
$www = Join-Path $build 'assets\www'
New-Item -ItemType Directory -Force -Path $www | Out-Null
Copy-Item (Join-Path $proj 'index.html') $www
Copy-Item (Join-Path $proj 'manifest.webmanifest') $www
Copy-Item (Join-Path $proj 'assets') (Join-Path $www 'assets') -Recurse
Write-Host ("web files: " + ((Get-ChildItem $www -Recurse -File | Measure-Object).Count))

# ---------- 2. 资源编译 + R.java ----------
Step 'aapt2 compile'
& "$bt\aapt2.exe" compile --dir (Join-Path $work 'res') -o (Join-Path $work 'res.zip')
if ($LASTEXITCODE -ne 0) { throw 'aapt2 compile failed' }

Step 'aapt2 link'
$unsigned = Join-Path $work 'app-unsigned.apk'
& "$bt\aapt2.exe" link -o $unsigned -I $androidJar `
  --manifest (Join-Path $work 'AndroidManifest.xml') `
  -A (Join-Path $build 'assets') `
  -R (Join-Path $work 'res.zip') `
  --java (Join-Path $build 'gen') `
  --min-sdk-version 24 --target-sdk-version 34 `
  --version-code 3 --version-name 1.0.2 `
  --auto-add-overlay
if ($LASTEXITCODE -ne 0) { throw 'aapt2 link failed' }

# ---------- 3. 编译 Java（含 R.java） ----------
Step 'javac'
$srcs = @()
$srcs += (Get-ChildItem (Join-Path $work 'src') -Recurse -Filter *.java | ForEach-Object { $_.FullName })
$srcs += (Get-ChildItem (Join-Path $build 'gen') -Recurse -Filter *.java | ForEach-Object { $_.FullName })
& "$jdk\bin\javac.exe" -encoding UTF-8 -source 8 -target 8 -nowarn -Xlint:-options -bootclasspath $androidJar -classpath $androidJar -d (Join-Path $build 'classes') $srcs
if ($LASTEXITCODE -ne 0) { throw 'javac failed' }

# ---------- 4. dex ----------
Step 'd8'
$classes = @(Get-ChildItem (Join-Path $build 'classes') -Recurse -Filter *.class | ForEach-Object { $_.FullName })
& "$bt\d8.bat" --release --min-api 24 --lib $androidJar --output (Join-Path $build 'dex') $classes
if ($LASTEXITCODE -ne 0) { throw 'd8 failed' }

# ---------- 5. 规范资源路径 + 塞 dex ----------
# aapt2 在 Windows 下会把 assets 写成反斜杠路径（assets\www\...），AssetManager 找不到；
# 这里用 Python 重新打包，把条目名统一成 '/'，同时写入 classes.dex。
Step 'repack + add classes.dex'
$py = 'C:\Users\lenovo\AppData\Local\Programs\DSH Desktop\resources\office-runtime\primary-runtime\dependencies\python\python.exe'
$withDex = Join-Path $work 'app-with-dex.apk'
& $py (Join-Path $root '_tools\fixapk.py') $unsigned (Join-Path $build 'dex\classes.dex') $withDex
if ($LASTEXITCODE -ne 0) { throw 'repack failed' }
$unsigned = $withDex

# ---------- 6. 签名 ----------
if (-not (Test-Path $ks)) {
  Step 'generate keystore'
  & "$jdk\bin\keytool.exe" -genkeypair -v -keystore $ks -alias $ksAlias `
    -keyalg RSA -keysize 2048 -validity 10950 `
    -storepass $ksPass -keypass $ksPass `
    -dname 'CN=Dark Archetype, OU=Sins Test, O=sintest, L=Beijing, ST=Beijing, C=CN'
  if ($LASTEXITCODE -ne 0) { throw 'keytool failed' }
}

Step 'zipalign'
$aligned = Join-Path $work 'app-aligned.apk'
& "$bt\zipalign.exe" -f 4 $unsigned $aligned
if ($LASTEXITCODE -ne 0) { throw 'zipalign failed' }

Step 'apksigner'
$signed = Join-Path $work 'app-release.apk'
& "$bt\apksigner.bat" sign --ks $ks --ks-key-alias $ksAlias `
  --ks-pass "pass:$ksPass" --key-pass "pass:$ksPass" `
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true `
  --out $signed $aligned
if ($LASTEXITCODE -ne 0) { throw 'apksigner failed' }

Step 'verify'
& "$bt\apksigner.bat" verify --print-certs $signed
& "$bt\aapt2.exe" dump badging $signed | Select-Object -First 6

$final = Join-Path $dist '七宗罪-1.0.2-release.apk'
Copy-Item $signed $final -Force
$mb = [math]::Round((Get-Item $final).Length / 1MB, 2)
Write-Host "`nDONE -> $final ($mb MB)" -ForegroundColor Green

exit 0

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

$repo = "https://github.com/jorispdejong/rusu"
$dir = if ($env:RUSU_INSTALL_DIR) { $env:RUSU_INSTALL_DIR } else { Join-Path $HOME ".rusu\bin" }
$arch = if ($env:PROCESSOR_ARCHITECTURE -eq "ARM64") { "arm64" } else { "amd64" }
$archive = "rusu_windows_$arch.tar.gz"
$base = if ($args.Count -gt 0) { "$repo/releases/download/v$($args[0].TrimStart('v'))" } else { "$repo/releases/latest/download" }

$work = Join-Path ([IO.Path]::GetTempPath()) ("rusu-install-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $work | Out-Null
try {
    Invoke-WebRequest -UseBasicParsing -Uri "$base/$archive" -OutFile (Join-Path $work $archive)
    Invoke-WebRequest -UseBasicParsing -Uri "$base/checksums.txt" -OutFile (Join-Path $work "checksums.txt")

    $line = Get-Content (Join-Path $work "checksums.txt") | Where-Object { ($_ -split "\s+")[1] -eq $archive }
    if (-not $line) { throw "rusu install: checksums.txt does not list $archive" }
    $expected = ($line -split "\s+")[0].ToLower()
    $actual = (Get-FileHash -Algorithm SHA256 (Join-Path $work $archive)).Hash.ToLower()
    if ($actual -ne $expected) { throw "rusu install: $archive has the checksum $actual, and checksums.txt lists $expected" }

    Push-Location $work
    try { & (Join-Path $env:SystemRoot "System32\tar.exe") -xzf $archive } finally { Pop-Location }
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path (Join-Path $work "rusu.exe"))) { throw "rusu install: $archive holds no rusu.exe" }

    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    Move-Item -Force (Join-Path $work "rusu.exe") (Join-Path $dir "rusu.exe")
    Write-Output "installed $(& (Join-Path $dir 'rusu.exe') --version) in $dir"

    $userPath = [Environment]::GetEnvironmentVariable("Path", "User")
    if (-not $userPath) { $userPath = "" }
    if (($userPath -split ";") -notcontains $dir) {
        [Environment]::SetEnvironmentVariable("Path", ($userPath.TrimEnd(";") + ";" + $dir).TrimStart(";"), "User")
        Write-Output "added $dir to the PATH of this user: open a new terminal to run it as rusu"
    }
}
finally {
    Remove-Item -Recurse -Force $work
}

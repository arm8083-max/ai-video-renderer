param(
    [string]$Narration = "narration.wav",
    [string]$Output = "public/final-audio.m4a"
)

$ErrorActionPreference = "Stop"
$duration = 100.640
$events = @(3.38, 13.80, 24.90, 33.82, 49.44, 56.96, 61.82, 65.02, 79.80, 91.26, 99.36)
$pings = ($events | ForEach-Object {
    $t = $_.ToString('0.00', [Globalization.CultureInfo]::InvariantCulture)
    "if(between(t\,$t\,$t+0.42)\,0.13*exp(-11*(t-$t))*sin(2*PI*(760+360*(t-$t))*(t-$t))\,0)"
}) -join "+"

$bed = "0.11*(sin(2*PI*110*t)+0.38*sin(2*PI*164.81*t)+0.22*sin(2*PI*220*t))*(0.68+0.18*sin(2*PI*0.08*t))"
$filter = @"
[0:a]highpass=f=70,lowpass=f=12000,loudnorm=I=-16:LRA=7:TP=-1.5[voice];
[1:a]highpass=f=75,lowpass=f=900,volume=0.16[bed];
[bed][voice]sidechaincompress=threshold=0.025:ratio=5:attack=18:release=280[ducked];
[2:a]highpass=f=240,lowpass=f=4000,volume=0.78[sfx];
[voice][ducked][sfx]amix=inputs=3:duration=longest:normalize=0,alimiter=limit=0.92,apad=pad_dur=0.10[out]
"@ -replace "`r?`n", ""

& ffmpeg -hide_banner -y `
    -i $Narration `
    -f lavfi -i "aevalsrc=${bed}:s=48000:d=$duration" `
    -f lavfi -i "aevalsrc=${pings}:s=48000:d=$duration" `
    -filter_complex $filter `
    -map "[out]" -c:a aac -b:a 192k -ar 48000 $Output

if ($LASTEXITCODE -ne 0) { throw "Audio assembly failed" }


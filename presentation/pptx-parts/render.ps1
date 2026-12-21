param([string]$pptx, [string]$outdir)
$app = New-Object -ComObject PowerPoint.Application
$p = $app.Presentations.Open($pptx, $true, $false, $false)
New-Item -ItemType Directory -Force $outdir | Out-Null
$i = 1
foreach ($s in $p.Slides) { $s.Export("$outdir\s$i.png", "PNG", 1600, 900); $i++ }
$p.Close()
$app.Quit()

$dir = 'D:\WORK_ZAP\zap-website\public\img\Cambodia_Tour\Siem_Reap\Roluos_Group'
$long = '\\?\' + $dir
$files = [System.IO.Directory]::GetFiles($long) | Sort-Object
$names = @('roluos-group-temples.jpg','preah-ko-temple.jpg','bakong-temple.jpg','lolei-temple.jpg','roluos-architecture.jpg','roluos-ruins.jpg')
if ($files.Count -ne 6) { Write-Output "unexpected count: $($files.Count)"; exit 1 }
for ($i=0; $i -lt 6; $i++) {
  $src = $files[$i]
  $dst = $long + '\tmp' + $i + '_' + $names[$i]
  [System.IO.File]::Move($src, $dst)
}
foreach ($f in [System.IO.Directory]::GetFiles($long)) {
  $n = [System.IO.Path]::GetFileName($f)
  if ($n -match '^tmp\d+_') {
    [System.IO.File]::Move($f, ($long + '\' + ($n -replace '^tmp\d+_','')))
  }
}
[System.IO.Directory]::GetFiles($long) | ForEach-Object { [System.IO.Path]::GetFileName($_) }

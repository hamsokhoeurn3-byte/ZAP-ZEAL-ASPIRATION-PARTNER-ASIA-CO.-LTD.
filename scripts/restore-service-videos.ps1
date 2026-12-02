$videos = @{
  'service-japan'      = 'japn_stay.mp4'
  'service-global'     = 'rental.mp4'
  'service-consulting' = 'cambodia_aset.mp4'
}

foreach ($l in @('ja','zh')) {
  foreach ($f in $videos.Keys) {
    $p = "content/pages/$f.$l.html"
    $c = Get-Content $p -Raw -Encoding UTF8
    if ($c -match '/Video/') { Write-Output "skip (has video): $p"; continue }
    $heroClass = ($f -replace '^service-','') + '-hero'
    # japan page uses japan-pricing-hero
    if ($f -eq 'service-japan') { $heroClass = 'japan-pricing-hero' }
    $old = "  <div class=`"$heroClass border-b border-red-100 py-14 sm:py-20 px-4 sm:px-6 lg:px-8`">`r`n    <div class=`"max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center`">"
    $new = "  <div class=`"$heroClass relative overflow-hidden border-b border-red-100 min-h-[520px] sm:min-h-[640px] lg:min-h-[720px] flex items-center py-14 sm:py-20 px-4 sm:px-6 lg:px-8`">`r`n    <video aria-label=`"hero video`" class=`"absolute inset-0 z-0 w-full h-full object-cover object-center max-w-full`" autoplay loop muted playsinline preload=`"metadata`"><source src=`"/Video/$($videos[$f])`" type=`"video/mp4`"/></video>`r`n    <div class=`"absolute inset-0 z-0`" style=`"background: rgba(255, 247, 248, 0.8);`"></div>`r`n    <div class=`"relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center`">"
    if ($c.Contains($old)) {
      Set-Content -Path $p -Value $c.Replace($old, $new) -Encoding UTF8 -NoNewline
      Write-Output "restored: $p"
    } else {
      Write-Output "NOT FOUND pattern in: $p"
    }
  }
}

$dir = 'D:\WORK_ZAP\zap-website\public\img\Cambodia_Tour\Siem_Reap\Beng_Mealea'
$long = '\\?\' + $dir
$map = @{
  'yQ0atzKUPZ-IFSQMhosQ9V99OUxB-6TvkNDwagJP_MsRJqizVxlYcnfqr-YssUU4IOcifepm91WaFGC2nb_n4bipiElvtct1sqLhwxrSCYeX4259Xlvtj3y69Q9x4MgUw-yefOVRqxQHhzOFVyxgT-6UF513ct1vplpzRtYb2mk9_SNa7uoIXfkDS1ueWFj0.jpg' = 'beng-mealea-ruins.jpg'
  'ITRlJLT22f5GhgbcNJem9mWOurXc8WuVr1RoOAJNKoqpPWi8Nub5sYt-9UemfWD60zISuIxEqiOO5f1rN9ZJDIPeodIxNztP0gLv5a129_xAgabpXqEQ8aKOZnGO9VYFy3pHvY7vGp5RJJZ_CjDVz9GEcnGCYOK1etXzgQuKh9zJcG0gNxG5AT1f-FJlcD9K.jpg' = 'beng-mealea-corridors.jpg'
  'YlV5nfr3ODKI09_GGnsgneRcVruqYQsyDk1k5FrSdM1tKiZJrZX0NXepuMjW0kf9_C3icv5ubb5r9txAVYHliIzDFcEIrFcfZn4_zlqboe9xIsNi9ggvKQk8IcaXm_xXiIG-B_9zbzZO4bPzEHSCSs5ne633ALgMl1tXtNLuYmNWUkSaGzu7OZqpoRllyXW1.jpg' = 'beng-mealea-forest.jpg'
}
foreach ($k in $map.Keys) {
  $src = "$long\$k"
  if (Test-Path -LiteralPath $src) {
    Move-Item -LiteralPath $src -Destination "$long\$($map[$k])" -Force
    Write-Output "OK -> $($map[$k])"
  } else {
    Write-Output "MISSING: $($k.Substring(0,20))..."
  }
}
[System.IO.Directory]::GetFiles($long) | ForEach-Object { [System.IO.Path]::GetFileName($_) }

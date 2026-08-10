$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 630
$scriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$outputPath = Join-Path (Split-Path -Parent $scriptRoot) 'public\og-default.png'

$bitmap = [System.Drawing.Bitmap]::new($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$paper = [System.Drawing.ColorTranslator]::FromHtml('#F3F5F2')
$ink = [System.Drawing.ColorTranslator]::FromHtml('#18211C')
$softInk = [System.Drawing.ColorTranslator]::FromHtml('#4F5D55')
$line = [System.Drawing.ColorTranslator]::FromHtml('#CBD3CD')
$orange = [System.Drawing.ColorTranslator]::FromHtml('#E56220')
$orangeSoft = [System.Drawing.ColorTranslator]::FromHtml('#FFE0CC')

$graphics.Clear($paper)

$gridPen = [System.Drawing.Pen]::new($line, 1)
for ($x = 760; $x -le $width; $x += 40) {
  $graphics.DrawLine($gridPen, $x, 0, $x, $height)
}
for ($y = 0; $y -le $height; $y += 40) {
  $graphics.DrawLine($gridPen, 760, $y, $width, $y)
}

$inkBrush = [System.Drawing.SolidBrush]::new($ink)
$softInkBrush = [System.Drawing.SolidBrush]::new($softInk)
$orangeBrush = [System.Drawing.SolidBrush]::new($orange)
$orangeSoftBrush = [System.Drawing.SolidBrush]::new($orangeSoft)
$paperBrush = [System.Drawing.SolidBrush]::new($paper)
$inkPen = [System.Drawing.Pen]::new($ink, 4)
$orangePen = [System.Drawing.Pen]::new($orange, 14)

$brandFont = [System.Drawing.Font]::new('Microsoft JhengHei UI', 29, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$displayFont = [System.Drawing.Font]::new('Microsoft JhengHei UI', 68, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$metaFont = [System.Drawing.Font]::new('Consolas', 19, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$catFont = [System.Drawing.Font]::new('Microsoft JhengHei UI', 54, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)

$graphics.FillRectangle($orangeBrush, 72, 66, 72, 72)
$graphics.DrawRectangle($inkPen, 72, 66, 72, 72)
$catFormat = [System.Drawing.StringFormat]::new()
$catFormat.Alignment = [System.Drawing.StringAlignment]::Center
$catFormat.LineAlignment = [System.Drawing.StringAlignment]::Center
$graphics.DrawString('貓', $catFont, $inkBrush, [System.Drawing.RectangleF]::new(72, 58, 72, 80), $catFormat)
$graphics.DrawString('文科橘貓', $brandFont, $inkBrush, 168, 82)
$graphics.DrawString('JOEY CAT AI / SOLO BUSINESS SYSTEMS', $metaFont, $softInkBrush, 168, 120)

$graphics.FillRectangle($orangeSoftBrush, 70, 246, 680, 50)
$graphics.DrawString('方向  →  驗證', $displayFont, $inkBrush, 70, 184)
$graphics.DrawString('→  工作系統', $displayFont, $inkBrush, 70, 290)

$graphics.DrawLine($orangePen, 72, 402, 690, 402)
$graphics.DrawString('能驗證・能執行・能自己維護', $brandFont, $inkBrush, 72, 430)
$graphics.DrawString('FOR SOLO BUSINESSES AND INDEPENDENT PROFESSIONALS', $metaFont, $softInkBrush, 72, 506)

$graphics.FillRectangle($inkBrush, 805, 100, 310, 430)
$graphics.DrawString('01', $metaFont, $orangeBrush, 850, 144)
$graphics.DrawString('DIRECTION', $metaFont, $paperBrush, 900, 144)
$graphics.DrawString('02', $metaFont, $orangeBrush, 850, 224)
$graphics.DrawString('COUNTEREVIDENCE', $metaFont, $paperBrush, 900, 224)
$graphics.DrawString('03', $metaFont, $orangeBrush, 850, 304)
$graphics.DrawString('VALIDATION', $metaFont, $paperBrush, 900, 304)
$graphics.DrawString('04', $metaFont, $orangeBrush, 850, 384)
$graphics.DrawString('HANDOFF', $metaFont, $paperBrush, 900, 384)
$graphics.DrawString('www.joeycatai.com', $metaFont, $orangeBrush, 850, 470)

$bitmap.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)

$catFormat.Dispose()
$brandFont.Dispose()
$displayFont.Dispose()
$metaFont.Dispose()
$catFont.Dispose()
$gridPen.Dispose()
$inkPen.Dispose()
$orangePen.Dispose()
$inkBrush.Dispose()
$softInkBrush.Dispose()
$orangeBrush.Dispose()
$orangeSoftBrush.Dispose()
$paperBrush.Dispose()
$graphics.Dispose()
$bitmap.Dispose()

Write-Output $outputPath

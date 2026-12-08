# Shows a small Windows window that asks for the ElevenLabs key and saves it to .env.
Set-Location (Join-Path $PSScriptRoot "..")
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
$node = if (Test-Path ".runtime\node\node.exe") { ".runtime\node\node.exe" } else { "node" }
$msg = "Paste your ElevenLabs API key.`n`nGet it at elevenlabs.io > Developers > API Keys > Create key > Copy."
for ($try = 1; $try -le 3; $try++) {
  $f = New-Object Windows.Forms.Form
  $f.Text = "Reel Studio"; $f.Size = New-Object Drawing.Size(460, 230); $f.StartPosition = "CenterScreen"; $f.TopMost = $true
  $f.FormBorderStyle = "FixedDialog"; $f.MaximizeBox = $false; $f.MinimizeBox = $false
  $l = New-Object Windows.Forms.Label; $l.Text = $msg; $l.Location = "16,14"; $l.Size = "420,70"; $f.Controls.Add($l)
  $t = New-Object Windows.Forms.TextBox; $t.UseSystemPasswordChar = $true; $t.Location = "16,92"; $t.Size = "410,24"; $f.Controls.Add($t)
  $ok = New-Object Windows.Forms.Button; $ok.Text = "Save"; $ok.Location = "350,135"; $ok.DialogResult = "OK"; $f.Controls.Add($ok); $f.AcceptButton = $ok
  $c = New-Object Windows.Forms.Button; $c.Text = "Cancel"; $c.Location = "265,135"; $c.DialogResult = "Cancel"; $f.Controls.Add($c); $f.CancelButton = $c
  if ($f.ShowDialog() -ne "OK") { Write-Host "cancelled"; exit 1 }
  $key = $t.Text.Trim()
  if ($key -eq "") { continue }
  $env:RS_NEW_KEY = $key
  & $node studio/tools/save-key.mjs
  Remove-Item Env:RS_NEW_KEY
  if ($LASTEXITCODE -eq 0) { exit 0 }
  $msg = "That key did not work. Check it and paste it again.`n`nelevenlabs.io > Developers > API Keys > Copy."
}
exit 1

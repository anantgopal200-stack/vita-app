param(
  [string]$Message = "feat: add members API route and improve Supabase logging"
)

$ErrorActionPreference = "Stop"

Write-Host "Repo status:"
git status

Write-Host "`nAdding all changes..."
git add -A

Write-Host "`nCommitting..."
git commit -m "$Message"

Write-Host "`nPushing to origin/main..."
git push origin main

Write-Host "`nDone."



param(
    [string]$Alias = "LwcDev",
    [int]$DurationDays = 7,
    [string]$DevHub = "cicdDevHub"
)

$ErrorActionPreference = "Stop"

Write-Host "Creating Scratch Org: $Alias" -ForegroundColor Cyan

sf org create scratch `
    --definition-file config/project-scratch-def.json `
    --alias $Alias `
    --target-dev-hub $DevHub `
    --duration-days $DurationDays `
    --set-default `
    --wait 10

if ($LASTEXITCODE -ne 0) {
    throw "Scratch Org creation failed."
}

Write-Host "Scratch Org created successfully." -ForegroundColor Green

sf org open --target-org $Alias

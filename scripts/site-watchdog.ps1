param(
    [string]$Url = "http://127.0.0.1:3000/api/health",
    [int]$IntervalSeconds = 30,
    [int]$FailuresBeforeRestart = 3
)

$projectRoot = Split-Path -Parent $PSScriptRoot
$failures = 0

Write-Host "Compound Awesome Co. watchdog started for $Url"

while ($true) {
    try {
        $response = Invoke-WebRequest -Uri $Url -TimeoutSec 10 -UseBasicParsing
        if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 300) {
            $failures = 0
        } else {
            $failures++
        }
    } catch {
        $failures++
        Write-Warning "Health check failed ($failures/$FailuresBeforeRestart): $($_.Exception.Message)"
    }

    if ($failures -ge $FailuresBeforeRestart) {
        Write-Warning "Health failure threshold reached. Restarting Docker services."
        Set-Location $projectRoot
        docker compose restart website
        $failures = 0
    }

    Start-Sleep -Seconds $IntervalSeconds
}

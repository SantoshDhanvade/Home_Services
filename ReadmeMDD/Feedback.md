# --- CONFIGURATION ---
$baseUrl = "http://localhost:8080/feedback"

# --- DATA: LIST OF APP FEEDBACKS ---
$feedbacks = @(
    @{ user="Rohan Patil"; role="Customer"; rating=5; feedback="The app is very easy to use! Found a plumber instantly." },
    @{ user="Priya Deshmukh"; role="Customer"; rating=4; feedback="Good app, but sometimes it loads slowly." },
    @{ user="Amit Joshi"; role="Customer"; rating=3; feedback="Please add more payment options." },
    @{ user="Sneha Pawar"; role="Customer"; rating=5; feedback="Love the interface. Very clean." },
    @{ user="Vikram Shinde"; role="Customer"; rating=2; feedback="I faced issues while booking." },
    @{ user="Aarav Patil"; role="Provider"; rating=5; feedback="Great platform for getting new customers!" },
    @{ user="Vihaan Deshmukh"; role="Provider"; rating=4; feedback="The dashboard is helpful but needs a dark mode toggle." },
    @{ user="Aditya Kulkarni"; role="Provider"; rating=3; feedback="Notification sound is too loud." },
    @{ user="Sai Joshi"; role="Provider"; rating=5; feedback="Increased my business by 50%. Thanks!" },
    @{ user="Arjun Pawar"; role="Provider"; rating=4; feedback="Please allow us to upload videos of our work." }
)

Write-Host "Starting App Feedback Seeding..." -ForegroundColor Cyan

foreach ($f in $feedbacks) {
    Write-Host "Sending feedback from $($f.user) ($($f.role))... " -NoNewline

    try {
        # Posting as JSON (Feedback endpoint uses @RequestBody)
        $jsonBody = $f | ConvertTo-Json
        
        $response = Invoke-RestMethod -Uri $baseUrl -Method Post `
            -Body $jsonBody `
            -ContentType "application/json"
            
        Write-Host "Success!" -ForegroundColor Green
    }
    catch {
        Write-Host "FAILED!" -ForegroundColor Red
        if ($_.Exception.Response) {
             try {
                 $reader = New-Object System.IO.StreamReader $_.Exception.Response.GetResponseStream()
                 $errBody = $reader.ReadToEnd()
                 Write-Host "Backend Response: $errBody" -ForegroundColor Yellow
             } catch {}
        }
    }
    Start-Sleep -Milliseconds 100
}

Write-Host "`nFeedback Seeding Completed!" -ForegroundColor Cyan
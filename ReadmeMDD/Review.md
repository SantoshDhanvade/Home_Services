# --- CONFIGURATION ---
$baseUrl = "http://localhost:8080/providers"

# --- DATA: LIST OF REVIEWS ---
# Mapping specific customers to providers
$reviews = @(
    @{ provId=1; custId=1; user="Rohan Patil"; rating=5; feedback="Excellent plumbing work! Fixed the leak in minutes." },
    @{ provId=1; custId=2; user="Priya Deshmukh"; rating=4; feedback="Good service but arrived slightly late." },
    @{ provId=2; custId=3; user="Amit Joshi"; rating=5; feedback="Very professional electrician. Highly recommended." },
    @{ provId=3; custId=4; user="Sneha Pawar"; rating=3; feedback="Cleaning was okay, but missed a few spots." },
    @{ provId=5; custId=5; user="Vikram Shinde"; rating=5; feedback="Great gardening service! My lawn looks amazing." },
    @{ provId=6; custId=6; user="Anjali Chavan"; rating=4; feedback="CCTV installed neatly. Good job." },
    @{ provId=10; custId=7; user="Rahul Kale"; rating=5; feedback="Saved me when I was locked out at night. Fast response!" },
    @{ provId=12; custId=8; user="Pooja Jadhav"; rating=5; feedback="The food was delicious! Everyone loved it." },
    @{ provId=15; custId=9; user="Suresh More"; rating=2; feedback="Clothes were not ironed properly." },
    @{ provId=20; custId=10; user="Kavita Gaikwad"; rating=4; feedback="Roof repair done well, no leaks so far." },
    @{ provId=21; custId=1; user="Rohan Patil"; rating=5; feedback="Fixed my fan regulator quickly." },
    @{ provId=25; custId=2; user="Priya Deshmukh"; rating=5; feedback="Installed fire extinguishers in our office perfectly." },
    @{ provId=30; custId=3; user="Amit Joshi"; rating=1; feedback="Carpet still looks dirty. Not satisfied." },
    @{ provId=40; custId=4; user="Sneha Pawar"; rating=5; feedback="Amazing home renovation ideas! Very creative." },
    @{ provId=50; custId=5; user="Vikram Shinde"; rating=4; feedback="Quick key making service." }
)

Write-Host "Starting Review Seeding..." -ForegroundColor Cyan

foreach ($r in $reviews) {
    $uri = "$baseUrl/$($r.provId)/reviews"
    
    Write-Host "Posting review for Provider $($r.provId) by $($r.user)... " -NoNewline

    try {
        # Posting as Form Data
        $response = Invoke-RestMethod -Uri $uri -Method Post -Form @{
            user     = $r.user
            userId   = $r.custId
            rating   = $r.rating
            feedback = $r.feedback
        }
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

Write-Host "`nReview Seeding Completed!" -ForegroundColor Cyan
# --- CONFIGURATION ---
$baseUrl = "http://localhost:8080/customers"

# --- CUSTOMER DATA (Array of HashTables) ---
$customers = @(
    @{
        name = "Rohan Patil"; email = "cust1@test.com"; phone = "9876543210"; password = "pass1";
        state = "Maharashtra"; district = "Pune"; taluka = "Haveli"; 
        image = "https://placehold.co/150x150?text=Rohan"
    },
    @{
        name = "Priya Deshmukh"; email = "cust2@test.com"; phone = "9876543211"; password = "pass2";
        state = "Maharashtra"; district = "Satara"; taluka = "Satara"; 
        image = "https://placehold.co/150x150?text=Priya"
    },
    @{
        name = "Amit Joshi"; email = "cust3@test.com"; phone = "9876543212"; password = "pass3";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Karvir"; 
        image = "https://placehold.co/150x150?text=Amit"
    },
    @{
        name = "Sneha Pawar"; email = "cust4@test.com"; phone = "9876543213"; password = "pass4";
        state = "Maharashtra"; district = "Sangli"; taluka = "Miraj"; 
        image = "https://placehold.co/150x150?text=Sneha"
    },
    @{
        name = "Vikram Shinde"; email = "cust5@test.com"; phone = "9876543214"; password = "pass5";
        state = "Maharashtra"; district = "Solapur"; taluka = "Solapur North"; 
        image = "https://placehold.co/150x150?text=Vikram"
    },
    @{
        name = "Anjali Chavan"; email = "cust6@test.com"; phone = "9876543215"; password = "pass6";
        state = "Maharashtra"; district = "Pune"; taluka = "Baramati"; 
        image = "https://placehold.co/150x150?text=Anjali"
    },
    @{
        name = "Rahul Kale"; email = "cust7@test.com"; phone = "9876543216"; password = "pass7";
        state = "Maharashtra"; district = "Satara"; taluka = "Karad"; 
        image = "https://placehold.co/150x150?text=Rahul"
    },
    @{
        name = "Pooja Jadhav"; email = "cust8@test.com"; phone = "9876543217"; password = "pass8";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Panhala"; 
        image = "https://placehold.co/150x150?text=Pooja"
    },
    @{
        name = "Suresh More"; email = "cust9@test.com"; phone = "9876543218"; password = "pass9";
        state = "Maharashtra"; district = "Sangli"; taluka = "Tasgaon"; 
        image = "https://placehold.co/150x150?text=Suresh"
    },
    @{
        name = "Kavita Gaikwad"; email = "cust10@test.com"; phone = "9876543219"; password = "pass10";
        state = "Maharashtra"; district = "Solapur"; taluka = "Pandharpur"; 
        image = "https://placehold.co/150x150?text=Kavita"
    }
);

Write-Host "Starting Bulk Insertion for 10 Customers..." -ForegroundColor Cyan

foreach ($customer in $customers) {
    Write-Host "Inserting $($customer.name)... " -NoNewline

    try {
        $response = Invoke-RestMethod -Uri $baseUrl -Method Post -TimeoutSec 10 -Form $customer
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

Write-Host "`nCustomer Seeding Completed!" -ForegroundColor Cyan
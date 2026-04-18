# --- CONFIGURATION ---
$baseUrl = "http://localhost:8080/providers"

# --- PROVIDER DATA (Array of HashTables) ---
$providers = @(
    @{
        name = "Aarav Patil"; email = "prov1@test.com"; phone = "9011111101"; username = "prov1"; password = "pass1";
        state = "Maharashtra"; district = "Pune"; taluka = "Haveli"; services = '["Plumbing"]';
        shortDescription = "Expert Plumber in Haveli";
        description = "I specialize in residential plumbing repairs and installation. Over 10 years of experience.";
        experience = "10 Years"; education = "Certified Plumber"; responseTime = "1 Hour"; availability = "Mon-Sat 9AM-6PM"
    },
    @{
        name = "Vihaan Deshmukh"; email = "prov2@test.com"; phone = "9011111102"; username = "prov2"; password = "pass2";
        state = "Maharashtra"; district = "Satara"; taluka = "Karad"; services = '["Electrical"]';
        shortDescription = "Licensed Electrician in Karad";
        description = "Professional electrical services for home and office. Safety is my priority.";
        experience = "8 Years"; education = "ITI Electrical"; responseTime = "2 Hours"; availability = "Mon-Sat 8AM-8PM"
    },
    @{
        name = "Aditya Kulkarni"; email = "prov3@test.com"; phone = "9011111103"; username = "prov3"; password = "pass3";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Karvir"; services = '["House Cleaning","Deep Cleaning"]';
        shortDescription = "Top-rated Cleaning Service";
        description = "We provide deep cleaning and sanitization services for your home using eco-friendly products.";
        experience = "5 Years"; education = "Certified Cleaner"; responseTime = "1 Day Notice"; availability = "Mon-Sun 7AM-5PM"
    },
    @{
        name = "Sai Joshi"; email = "prov4@test.com"; phone = "9011111104"; username = "prov4"; password = "pass4";
        state = "Maharashtra"; district = "Sangli"; taluka = "Miraj"; services = '["Painter","Interior Painting"]';
        shortDescription = "Creative Painter in Miraj";
        description = "Transform your home with our expert interior and exterior painting services.";
        experience = "12 Years"; education = "Diploma in Arts"; responseTime = "3 Hours"; availability = "Mon-Sat 9AM-7PM"
    },
    @{
        name = "Arjun Pawar"; email = "prov5@test.com"; phone = "9011111105"; username = "prov5"; password = "pass5";
        state = "Maharashtra"; district = "Solapur"; taluka = "Barshi"; services = '["Gardening","Tree Trimming"]';
        shortDescription = "Landscape & Gardening Expert";
        description = "Full service gardening, lawn mowing, and tree trimming services.";
        experience = "7 Years"; education = "Horticulture Cert"; responseTime = "Same Day"; availability = "Mon-Sun 6AM-6PM"
    },
    @{
        name = "Reyansh Shinde"; email = "prov6@test.com"; phone = "9011111106"; username = "prov6"; password = "pass6";
        state = "Maharashtra"; district = "Pune"; taluka = "Pune City"; services = '["CCTV Installation"]';
        shortDescription = "Secure your home with CCTV";
        description = "Professional installation of security cameras and smart home devices.";
        experience = "4 Years"; education = "Tech Certificate"; responseTime = "2 Hours"; availability = "Mon-Fri 9AM-6PM"
    },
    @{
        name = "Krishna Chavan"; email = "prov7@test.com"; phone = "9011111107"; username = "prov7"; password = "pass7";
        state = "Maharashtra"; district = "Satara"; taluka = "Satara"; services = '["Appliance Repair"]';
        shortDescription = "Fast Appliance Repair";
        description = "Fixing washing machines, fridges, and ACs in Satara city.";
        experience = "15 Years"; education = "Appliance Eng."; responseTime = "1 Hour"; availability = "Mon-Sat 9AM-9PM"
    },
    @{
        name = "Ishaan Kale"; email = "prov8@test.com"; phone = "9011111108"; username = "prov8"; password = "pass8";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Panhala"; services = '["Pest Control"]';
        shortDescription = "Pest Control Expert";
        description = "Get rid of termites, cockroaches, and ants safely and effectively.";
        experience = "6 Years"; education = "Pest Control Lic"; responseTime = "24 Hours"; availability = "Mon-Sat 10AM-6PM"
    },
    @{
        name = "Shaurya Jadhav"; email = "prov9@test.com"; phone = "9011111109"; username = "prov9"; password = "pass9";
        state = "Maharashtra"; district = "Sangli"; taluka = "Tasgaon"; services = '["Masonry","Tiling"]';
        shortDescription = "Expert Mason and Tiler";
        description = "High quality flooring and wall tiling services.";
        experience = "20 Years"; education = "Civil Experience"; responseTime = "2 Days Notice"; availability = "Mon-Sat 8AM-5PM"
    },
    @{
        name = "Atharv More"; email = "prov10@test.com"; phone = "9011111110"; username = "prov10"; password = "pass10";
        state = "Maharashtra"; district = "Solapur"; taluka = "Pandharpur"; services = '["Locksmith Services"]';
        shortDescription = "Emergency Locksmith";
        description = "Locked out? I can help with door and window locks.";
        experience = "9 Years"; education = "Locksmith Cert"; responseTime = "30 Mins"; availability = "24/7 Emergency"
    },
    @{
        name = "Anaya Gaikwad"; email = "prov11@test.com"; phone = "9011111111"; username = "prov11"; password = "pass11";
        state = "Maharashtra"; district = "Pune"; taluka = "Mulshi"; services = '["Babysitting"]';
        shortDescription = "Trusted Babysitter";
        description = "Caring and experienced babysitter for your little ones.";
        experience = "3 Years"; education = "Childcare Cert"; responseTime = "1 Day Notice"; availability = "Weekends Only"
    },
    @{
        name = "Saanvi Bhosale"; email = "prov12@test.com"; phone = "9011111112"; username = "prov12"; password = "pass12";
        state = "Maharashtra"; district = "Satara"; taluka = "Wai"; services = '["Cooking & Catering"]';
        shortDescription = "Home Cook & Catering";
        description = "Delicious homemade food for parties and daily meals.";
        experience = "10 Years"; education = "Culinary Arts"; responseTime = "2 Days Notice"; availability = "Mon-Sun 7AM-9PM"
    },
    @{
        name = "Myra Sawant"; email = "prov13@test.com"; phone = "9011111113"; username = "prov13"; password = "pass13";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Shirol"; services = '["Pet Grooming"]';
        shortDescription = "Pet Grooming Services";
        description = "We love pets! Bathing, trimming, and grooming for cats and dogs.";
        experience = "4 Years"; education = "Vet Assistant"; responseTime = "Same Day"; availability = "Tue-Sun 10AM-6PM"
    },
    @{
        name = "Diya Deshpande"; email = "prov14@test.com"; phone = "9011111114"; username = "prov14"; password = "pass14";
        state = "Maharashtra"; district = "Sangli"; taluka = "Walwa (Islampur)"; services = '["Home Tutoring"]';
        shortDescription = "Math & Science Tutor";
        description = "Personalized home tutoring for students from class 5 to 10.";
        experience = "5 Years"; education = "B.Ed"; responseTime = "Evening"; availability = "Mon-Fri 4PM-8PM"
    },
    @{
        name = "Riya Kadam"; email = "prov15@test.com"; phone = "9011111115"; username = "prov15"; password = "pass15";
        state = "Maharashtra"; district = "Solapur"; taluka = "Solapur South"; services = '["Laundry & Dry Cleaning"]';
        shortDescription = "Express Laundry";
        description = "Wash, iron, and dry clean services with pickup and delivery.";
        experience = "8 Years"; education = "None"; responseTime = "24 Hours"; availability = "Mon-Sat 9AM-9PM"
    },
    @{
        name = "Pari Tambe"; email = "prov16@test.com"; phone = "9011111116"; username = "prov16"; password = "pass16";
        state = "Maharashtra"; district = "Pune"; taluka = "Baramati"; services = '["Plumbing","Water Tank Cleaning"]';
        shortDescription = "Plumbing & Tank Clean";
        description = "Comprehensive water solutions for your home.";
        experience = "6 Years"; education = "Plumbing Cert"; responseTime = "2 Hours"; availability = "Mon-Sat 8AM-6PM"
    },
    @{
        name = "Aditi Shetty"; email = "prov17@test.com"; phone = "9011111117"; username = "prov17"; password = "pass17";
        state = "Maharashtra"; district = "Satara"; taluka = "Mahabaleshwar"; services = '["HVAC (Heating, Ventilation, Air Conditioning)"]';
        shortDescription = "AC Repair & Install";
        description = "Cooling solutions for the hot summer. Expert AC technician.";
        experience = "11 Years"; education = "HVAC Diploma"; responseTime = "4 Hours"; availability = "Mon-Sat 9AM-7PM"
    },
    @{
        name = "Kiara Mane"; email = "prov18@test.com"; phone = "9011111118"; username = "prov18"; password = "pass18";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Kagal"; services = '["Solar Panel Installation"]';
        shortDescription = "Solar Solutions";
        description = "Go green with our solar panel installation services.";
        experience = "7 Years"; education = "Green Energy Cert"; responseTime = "1 Week Notice"; availability = "Mon-Fri 9AM-5PM"
    },
    @{
        name = "Prisha Salunkhe"; email = "prov19@test.com"; phone = "9011111119"; username = "prov19"; password = "pass19";
        state = "Maharashtra"; district = "Sangli"; taluka = "Khanapur (Vita)"; services = '["Furniture Assembly"]';
        shortDescription = "Furniture Assembly Pro";
        description = "I assemble beds, wardrobes, tables from IKEA and other brands.";
        experience = "3 Years"; education = "Carpentry"; responseTime = "Same Day"; availability = "Mon-Sun 10AM-8PM"
    },
    @{
        name = "Rohan Patil"; email = "prov20@test.com"; phone = "9011111120"; username = "prov20"; password = "pass20";
        state = "Maharashtra"; district = "Solapur"; taluka = "Sangola"; services = '["Roofing"]';
        shortDescription = "Roof Repair Specialist";
        description = "Leakage fixing and new roof installation services.";
        experience = "14 Years"; education = "Civil Work"; responseTime = "1 Day"; availability = "Mon-Sat 8AM-5PM"
    },
    @{
        name = "Rahul Deshmukh"; email = "prov21@test.com"; phone = "9011111121"; username = "prov21"; password = "pass21";
        state = "Maharashtra"; district = "Pune"; taluka = "Shirur"; services = '["Electrical"]';
        shortDescription = "Shirur Electricals";
        description = "All kinds of electrical wiring and fitting works.";
        experience = "9 Years"; education = "Electrician Lic"; responseTime = "1 Hour"; availability = "24/7"
    },
    @{
        name = "Amit Kulkarni"; email = "prov22@test.com"; phone = "9011111122"; username = "prov22"; password = "pass22";
        state = "Maharashtra"; district = "Satara"; taluka = "Khandala"; services = '["Pet Sitting"]';
        shortDescription = "Pet Sitter";
        description = "I take care of your pets while you are away.";
        experience = "2 Years"; education = "Animal Lover"; responseTime = "1 Day Notice"; availability = "Flexible"
    },
    @{
        name = "Sneha Joshi"; email = "prov23@test.com"; phone = "9011111123"; username = "prov23"; password = "pass23";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Hatkanangale"; services = '["Elderly Care"]';
        shortDescription = "Compassionate Elderly Care";
        description = "Professional nursing and caretaking for seniors.";
        experience = "5 Years"; education = "Nursing Degree"; responseTime = "Immediate"; availability = "24/7 Shifts"
    },
    @{
        name = "Pooja Pawar"; email = "prov24@test.com"; phone = "9011111124"; username = "prov24"; password = "pass24";
        state = "Maharashtra"; district = "Sangli"; taluka = "Atpadi"; services = '["Internet & Cable Setup"]';
        shortDescription = "Network Technician";
        description = "Wifi setup, LAN cabling and dish TV installation.";
        experience = "4 Years"; education = "Networking Cert"; responseTime = "3 Hours"; availability = "Mon-Sat 9AM-7PM"
    },
    @{
        name = "Vikram Shinde"; email = "prov25@test.com"; phone = "9011111125"; username = "prov25"; password = "pass25";
        state = "Maharashtra"; district = "Solapur"; taluka = "Mohol"; services = '["Fire Safety Equipment Installation"]';
        shortDescription = "Fire Safety Install";
        description = "Install extinguishers and alarms for safety.";
        experience = "8 Years"; education = "Safety Officer"; responseTime = "2 Days"; availability = "Mon-Fri 9AM-5PM"
    },
    @{
        name = "Suresh Chavan"; email = "prov26@test.com"; phone = "9011111126"; username = "prov26"; password = "pass26";
        state = "Maharashtra"; district = "Pune"; taluka = "Indapur"; services = '["Grill & Gate Fabrication"]';
        shortDescription = "Welder & Fabricator";
        description = "Custom grills, gates, and metal works.";
        experience = "18 Years"; education = "Welder"; responseTime = "1 Week"; availability = "Mon-Sat 8AM-6PM"
    },
    @{
        name = "Ramesh Kale"; email = "prov27@test.com"; phone = "9011111127"; username = "prov27"; password = "pass27";
        state = "Maharashtra"; district = "Satara"; taluka = "Phaltan"; services = '["Door & Window Repair"]';
        shortDescription = "Carpenter Services";
        description = "Fixing creaky doors, broken windows, and furniture.";
        experience = "12 Years"; education = "Carpenter"; responseTime = "Same Day"; availability = "Mon-Sat 9AM-7PM"
    },
    @{
        name = "Aarav Jadhav"; email = "prov28@test.com"; phone = "9011111128"; username = "prov28"; password = "pass28";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Gadhinglaj"; services = '["Gutter Cleaning"]';
        shortDescription = "Clean Gutters";
        description = "Prevent water damage with regular gutter cleaning.";
        experience = "3 Years"; education = "None"; responseTime = "1 Day"; availability = "Mon-Sun 8AM-4PM"
    },
    @{
        name = "Vihaan More"; email = "prov29@test.com"; phone = "9011111129"; username = "prov29"; password = "pass29";
        state = "Maharashtra"; district = "Sangli"; taluka = "Palus"; services = '["Pressure Washing"]';
        shortDescription = "Power Wash Service";
        description = "Cleaning driveways, decks, and walls.";
        experience = "2 Years"; education = "None"; responseTime = "2 Days"; availability = "Weekends"
    },
    @{
        name = "Aditya Gaikwad"; email = "prov30@test.com"; phone = "9011111130"; username = "prov30"; password = "pass30";
        state = "Maharashtra"; district = "Solapur"; taluka = "Malshiras"; services = '["Carpet Cleaning"]';
        shortDescription = "Carpet & Rug Cleaners";
        description = "Deep cleaning for your expensive carpets.";
        experience = "6 Years"; education = "Cleaning Cert"; responseTime = "3 Hours"; availability = "Mon-Sat 9AM-6PM"
    },
    @{
        name = "Sai Bhosale"; email = "prov31@test.com"; phone = "9011111131"; username = "prov31"; password = "pass31";
        state = "Maharashtra"; district = "Pune"; taluka = "Bhor"; services = '["Interior Design"]';
        shortDescription = "Modern Interiors";
        description = "Designing spaces that reflect your style.";
        experience = "9 Years"; education = "B.Design"; responseTime = "Consultation"; availability = "Mon-Fri 10AM-5PM"
    },
    @{
        name = "Arjun Sawant"; email = "prov32@test.com"; phone = "9011111132"; username = "prov32"; password = "pass32";
        state = "Maharashtra"; district = "Satara"; taluka = "Koregaon"; services = '["Chimney Sweep"]';
        shortDescription = "Chimney Cleaning";
        description = "Keep your kitchen safe and smoke-free.";
        experience = "5 Years"; education = "None"; responseTime = "2 Hours"; availability = "Mon-Sat 9AM-5PM"
    },
    @{
        name = "Reyansh Deshpande"; email = "prov33@test.com"; phone = "9011111133"; username = "prov33"; password = "pass33";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Radhanagari"; services = '["Tree Trimming"]';
        shortDescription = "Arborist Services";
        description = "Safe tree cutting and trimming services.";
        experience = "10 Years"; education = "Arborist"; responseTime = "2 Days"; availability = "Mon-Sat 8AM-5PM"
    },
    @{
        name = "Krishna Kadam"; email = "prov34@test.com"; phone = "9011111134"; username = "prov34"; password = "pass34";
        state = "Maharashtra"; district = "Sangli"; taluka = "Kadegaon"; services = '["Smart Home Device Setup"]';
        shortDescription = "Smart Home Expert";
        description = "Setup Alexa, Google Home, and smart lights.";
        experience = "3 Years"; education = "IT Tech"; responseTime = "Same Day"; availability = "Mon-Sun 10AM-8PM"
    },
    @{
        name = "Ishaan Tambe"; email = "prov35@test.com"; phone = "9011111135"; username = "prov35"; password = "pass35";
        state = "Maharashtra"; district = "Solapur"; taluka = "Akkalkot"; services = '["Modular Kitchen Setup"]';
        shortDescription = "Kitchen King";
        description = "Installation of modular kitchen cabinets and fittings.";
        experience = "12 Years"; education = "Carpenter"; responseTime = "1 Week"; availability = "Mon-Sat 9AM-6PM"
    },
    @{
        name = "Shaurya Shetty"; email = "prov36@test.com"; phone = "9011111136"; username = "prov36"; password = "pass36";
        state = "Maharashtra"; district = "Pune"; taluka = "Junnar"; services = '["False Ceiling Installation"]';
        shortDescription = "Ceiling Decor";
        description = "POP and Gypsum false ceiling works.";
        experience = "8 Years"; education = "Interior Work"; responseTime = "3 Days"; availability = "Mon-Sat 9AM-6PM"
    },
    @{
        name = "Atharv Mane"; email = "prov37@test.com"; phone = "9011111137"; username = "prov37"; password = "pass37";
        state = "Maharashtra"; district = "Satara"; taluka = "Patan"; services = '["Sanitization & Disinfection"]';
        shortDescription = "Home Sanitize";
        description = "Keep your family safe from viruses and bacteria.";
        experience = "4 Years"; education = "Health Safety"; responseTime = "Same Day"; availability = "Mon-Sun 8AM-8PM"
    },
    @{
        name = "Anaya Salunkhe"; email = "prov38@test.com"; phone = "9011111138"; username = "prov38"; password = "pass38";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Chandgad"; services = '["Window Cleaning"]';
        shortDescription = "Crystal Clear Windows";
        description = "Professional cleaning for glass windows and facades.";
        experience = "2 Years"; education = "None"; responseTime = "1 Day"; availability = "Weekends"
    },
    @{
        name = "Saanvi Patil"; email = "prov39@test.com"; phone = "9011111139"; username = "prov39"; password = "pass39";
        state = "Maharashtra"; district = "Sangli"; taluka = "Jat"; services = '["Fence Installation"]';
        shortDescription = "Fencing Contractor";
        description = "Secure your property with wire or wood fencing.";
        experience = "7 Years"; education = "Civil"; responseTime = "3 Days"; availability = "Mon-Sat 8AM-6PM"
    },
    @{
        name = "Myra Deshmukh"; email = "prov40@test.com"; phone = "9011111140"; username = "prov40"; password = "pass40";
        state = "Maharashtra"; district = "Solapur"; taluka = "Karmala"; services = '["Home Remodeling"]';
        shortDescription = "Renovation Experts";
        description = "Complete home renovation services.";
        experience = "15 Years"; education = "Architect"; responseTime = "Consultation"; availability = "Mon-Fri 9AM-5PM"
    },
    @{
        name = "Diya Kulkarni"; email = "prov41@test.com"; phone = "9011111141"; username = "prov41"; password = "pass41";
        state = "Maharashtra"; district = "Pune"; taluka = "Daund"; services = '["Plumbing"]';
        shortDescription = "Daund Plumbers";
        description = "Quick fix for leaks and blocks.";
        experience = "5 Years"; education = "Plumber"; responseTime = "1 Hour"; availability = "Mon-Sat 8AM-8PM"
    },
    @{
        name = "Riya Joshi"; email = "prov42@test.com"; phone = "9011111142"; username = "prov42"; password = "pass42";
        state = "Maharashtra"; district = "Satara"; taluka = "Jawali"; services = '["Electrical"]';
        shortDescription = "Jawali Electric";
        description = "Home wiring and fuse repair.";
        experience = "6 Years"; education = "Electrician"; responseTime = "2 Hours"; availability = "Mon-Sat 9AM-7PM"
    },
    @{
        name = "Pari Pawar"; email = "prov43@test.com"; phone = "9011111143"; username = "prov43"; password = "pass43";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Ajra"; services = '["House Cleaning"]';
        shortDescription = "Ajra Cleaners";
        description = "Daily and weekly home cleaning.";
        experience = "3 Years"; education = "None"; responseTime = "1 Day"; availability = "Mon-Sun 7AM-11AM"
    },
    @{
        name = "Aditi Shinde"; email = "prov44@test.com"; phone = "9011111144"; username = "prov44"; password = "pass44";
        state = "Maharashtra"; district = "Sangli"; taluka = "Shirala"; services = '["Painter"]';
        shortDescription = "Shirala Paints";
        description = "Wall painting and texture designs.";
        experience = "8 Years"; education = "Painter"; responseTime = "2 Days"; availability = "Mon-Sat 9AM-6PM"
    },
    @{
        name = "Kiara Chavan"; email = "prov45@test.com"; phone = "9011111145"; username = "prov45"; password = "pass45";
        state = "Maharashtra"; district = "Solapur"; taluka = "Mangalwedha"; services = '["Gardening"]';
        shortDescription = "Green Gardens";
        description = "Planting and maintenance.";
        experience = "4 Years"; education = "Gardener"; responseTime = "Weekly"; availability = "Mon-Sat 7AM-10AM"
    },
    @{
        name = "Prisha Kale"; email = "prov46@test.com"; phone = "9011111146"; username = "prov46"; password = "pass46";
        state = "Maharashtra"; district = "Pune"; taluka = "Velhe"; services = '["CCTV Installation"]';
        shortDescription = "Velhe Security";
        description = "Camera setup for farms and homes.";
        experience = "5 Years"; education = "Tech"; responseTime = "Same Day"; availability = "Mon-Sat 9AM-6PM"
    },
    @{
        name = "Rohan Jadhav"; email = "prov47@test.com"; phone = "9011111147"; username = "prov47"; password = "pass47";
        state = "Maharashtra"; district = "Satara"; taluka = "Man"; services = '["Appliance Repair"]';
        shortDescription = "Man Taluka Repairs";
        description = "Repairing home appliances.";
        experience = "10 Years"; education = "Mechanic"; responseTime = "3 Hours"; availability = "Mon-Sat 9AM-7PM"
    },
    @{
        name = "Rahul More"; email = "prov48@test.com"; phone = "9011111148"; username = "prov48"; password = "pass48";
        state = "Maharashtra"; district = "Kolhapur"; taluka = "Bhudargad"; services = '["Pest Control"]';
        shortDescription = "Bhudargad Pest";
        description = "Farm and home pest control.";
        experience = "7 Years"; education = "Licensed"; responseTime = "1 Day"; availability = "Mon-Sat 8AM-6PM"
    },
    @{
        name = "Amit Gaikwad"; email = "prov49@test.com"; phone = "9011111149"; username = "prov49"; password = "pass49";
        state = "Maharashtra"; district = "Sangli"; taluka = "Kavathe Mahankal"; services = '["Masonry"]';
        shortDescription = "Kavathe Construction";
        description = "Small construction works.";
        experience = "12 Years"; education = "Mason"; responseTime = "1 Week"; availability = "Mon-Sat 8AM-5PM"
    },
    @{
        name = "Sneha Bhosale"; email = "prov50@test.com"; phone = "9011111150"; username = "prov50"; password = "pass50";
        state = "Maharashtra"; district = "Solapur"; taluka = "Solapur North"; services = '["Locksmith Services"]';
        shortDescription = "Solapur Keys";
        description = "Key making and lock repair.";
        experience = "6 Years"; education = "Locksmith"; responseTime = "1 Hour"; availability = "Mon-Sat 9AM-9PM"
    }
);

Write-Host "Starting Bulk Insertion for 50 Providers..." -ForegroundColor Cyan

foreach ($provider in $providers) {
    Write-Host "Inserting $($provider.name)... " -NoNewline

    try {
        $response = Invoke-RestMethod -Uri $baseUrl -Method Post -TimeoutSec 10 -Form $provider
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

Write-Host "`nData Seeding Completed!" -ForegroundColor Cyan
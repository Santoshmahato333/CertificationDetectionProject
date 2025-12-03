# Quick Start Script for Windows PowerShell
# Run this after configuring your .env file

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Certificate Verification System" -ForegroundColor Cyan
Write-Host "  Quick Start Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "❌ Error: .env file not found!" -ForegroundColor Red
    Write-Host "Please copy .env.example to .env and configure it." -ForegroundColor Yellow
    Write-Host "Run: Copy-Item .env.example .env" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Found .env file" -ForegroundColor Green

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host ""
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✅ Dependencies already installed" -ForegroundColor Green
}

# Check if contracts are compiled
if (-not (Test-Path "artifacts")) {
    Write-Host ""
    Write-Host "🔨 Compiling smart contracts..." -ForegroundColor Yellow
    npm run compile
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to compile contracts" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Contracts compiled" -ForegroundColor Green
} else {
    Write-Host "✅ Contracts already compiled" -ForegroundColor Green
}

# Copy ABI if needed
$abiSource = "artifacts\contracts\CertificateVerification.sol\CertificateVerification.json"
$abiDest = "src\contracts\CertificateVerification.json"

if (Test-Path $abiSource) {
    if (-not (Test-Path "src\contracts")) {
        New-Item -ItemType Directory -Path "src\contracts" -Force | Out-Null
    }
    Copy-Item $abiSource $abiDest -Force
    Write-Host "✅ Contract ABI copied to src/contracts/" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Configure your .env file with:" -ForegroundColor White
Write-Host "   - Supabase URL and API key" -ForegroundColor Gray
Write-Host "   - Sepolia RPC URL (from Infura/Alchemy)" -ForegroundColor Gray
Write-Host "   - Your MetaMask private key" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Set up Supabase database:" -ForegroundColor White
Write-Host "   - Run the SQL in database/setup.sql" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Deploy smart contract:" -ForegroundColor White
Write-Host "   npm run deploy" -ForegroundColor Cyan
Write-Host ""
Write-Host "4. Start development server:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Yellow
Write-Host "   - SETUP_GUIDE.md - Detailed setup instructions" -ForegroundColor Gray
Write-Host "   - TESTING.md - Testing guide" -ForegroundColor Gray
Write-Host "   - DEPLOYMENT.md - Production deployment" -ForegroundColor Gray
Write-Host "   - PROJECT_SUMMARY.md - Complete overview" -ForegroundColor Gray
Write-Host ""
Write-Host "🚀 Ready to start? Run: npm run dev" -ForegroundColor Green
Write-Host ""

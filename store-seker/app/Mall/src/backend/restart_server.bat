
echo "Stopping any running node processes..."
taskkill /F /IM node.exe /T

echo "Starting Backend Server..."
start "Backend Server" cmd /k "cd d:\stor-seeker\store-seker\store-seker\app\Mall\src\backend && node server.js"

echo "Done. Please refresh your browser."

#!/bin/bash

echo "🚀 Starting Acestudy..."
echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🎨 Starting Frontend (http://localhost:3000)..."
npm run dev &

echo ""
echo "⚙️  Starting Backend (http://localhost:5001)..."
npm run server:dev &

echo ""
echo "✅ Acestudy is running!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5001/api/health"
echo ""
echo "Press Ctrl+C to stop all servers"

wait

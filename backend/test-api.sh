#!/bin/bash

echo "Démarrage du serveur backend..."
cd /root/cours/proj1/backend
node app.js &
SERVER_PID=$!
sleep 3

echo ""
echo "Test des endpoints API :"
echo "========================"

echo "1. Test GET /api/categories"
curl -s http://localhost:5000/api/categories | head -50
echo ""

echo "2. Test GET /api/artisans/top"
curl -s http://localhost:5000/api/artisans/top | head -50
echo ""

echo "3. Test GET /api/artisans"
curl -s http://localhost:5000/api/artisans | head -50
echo ""

echo "4. Test GET /api/artisans/1"
curl -s http://localhost:5000/api/artisans/1 | head -50
echo ""

echo "Arrêt du serveur..."
kill $SERVER_PID

echo "Tests terminés."
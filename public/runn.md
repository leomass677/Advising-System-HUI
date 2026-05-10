npm run dev
npm run dev:client
python app.py

Terminal 1 - Express Backend:
npm run dev

Terminal 2 - React Frontend
npm run dev:client

Terminal 3 - Flask AI Service:
cd ai-service
python app.py

npm run dev # Express on port 3000
npm run dev:client # React on port 5000 (proxies /api to 3000)
npm run dev:py # Flask on port 5001

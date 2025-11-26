# 🚀 NASA APOD Explorer:
A simple Spring Boot project that fetches NASA’s Astronomy Picture of the Day (APOD) using the NASA API with caching and environment-based API key support.

# 🔧 Tech Used :
Java 21
Spring Boot
Spring Web + Caffeine Cache
NASA APOD API

# 🔑 Set NASA API Key (Local Environment)
Windows (CMD)
setx NASA_API_KEY "YOUR_API_KEY"

# Check:
echo %NASA_API_KEY%
After setting the key, restart CMD.

# ▶️ Run the Project
mvn spring-boot:run

# 🌐 API Endpoints
Method	Endpoint	Description
GET	/api/apod/today	Fetch today's NASA APOD
GET	/api/apod?date=YYYY-MM-DD	Fetch APOD by date (optional feature)


# 📤 Push to GitHub (CMD)
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main

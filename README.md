📱 React Native Post Search App

A mobile application built using React Native (Expo) that fetches posts from a public API, allows users to search posts instantly, and saves search history using AsyncStorage. The app also includes modern UI enhancements and bonus features.

🚀 Features
✅ Mandatory Features (As per Assessment)

📡 Fetch posts from API
https://jsonplaceholder.typicode.com/posts

📋 Display posts using FlatList

🔍 Real-time search filtering (case-insensitive)

💾 Save search text using AsyncStorage

🔄 Restore search automatically on app restart

⚠️ Error handling for:

No internet / API failure

Empty search results

🌟 Bonus Features

❤️ Favorite posts (saved in AsyncStorage)

🔄 Pull-to-refresh

🔍 Search bar with icon and clear button

⚡ Debounced search for smooth typing

🎨 Modern and responsive UI

📱 Works on both mobile and web (Expo)

🛠️ Tech Stack

React Native

Expo

AsyncStorage

JavaScript / TypeScript

Expo Vector Icons

📂 Project Structure
postApp/
 ├── app/(tabs)/index.tsx     # Main screen
 ├── components/PostCard.js  # Reusable post card
 ├── services/api.js         # API service
 ├── assets/
 ├── package.json
 └── README.md

▶️ How to Run the Project
1️⃣ Install Dependencies
npm install

2️⃣ Start the App
npx expo start


For clearing cache (recommended):

npx expo start -c

3️⃣ Run on Device

📱 Install Expo Go App on your mobile

Scan the QR code from terminal

OR press W to run on web browser

🧪 Testing Checklist

✔ Posts load successfully

✔ Search filters instantly

✔ Search persists after app restart

✔ Favorites save correctly

✔ Pull-to-refresh works

✔ Error message appears when internet is off

✔ Empty search shows “No posts found”

📦 Libraries Used

expo

react-native

@react-native-async-storage/async-storage

@expo/vector-icons

👨‍💻 Developer

Name: Sunil Kumar
Role: Full Stack Developer / Fresher
Skills: React, React Native, Java, Spring Boot, SQL, Tailwind CSS

📌 Notes

This project follows clean architecture with reusable components.

API logic is separated into service files.

UI is optimized for mobile experience.
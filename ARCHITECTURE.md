# Nutrition Assistant - Technical Architecture

## Overview
The Nutrition Assistant system is built using the MERN stack (MongoDB, Express.js, React, Node.js) and is divided into three main components: User Interface, Backend Services, and External Services.

## 1. User Interface (Frontend)
* **Technology:** React.js
* **Description:** The interface through which users interact with the system. It handles user inputs, searches, and displays nutrition dashboards and meal logs.
* **Communication:** Sends requests to the Backend Services API.

## 2. Backend Services (Backend)
* **Technology:** Node.js, Express.js, MongoDB
* **Components:**
  * **API:** Handles incoming HTTP requests and outgoing responses to the User Interface.
  * **Nutrition Functions:** The core business logic module that processes and calculates nutrition-related functionalities (e.g., calculating macros based on portion sizes).
  * **Database:** MongoDB database for securely storing and retrieving user profiles, goals, and daily meal records.

## 3. External Services
* **Description:** Third-party APIs that the system interacts with to fetch raw data.
* **External APIs:** Integration with a nutrition database (e.g., USDA FoodData Central or Edamam) to retrieve accurate food items and their baseline nutritional values.

## System Data Flow
1. User interacts with the **User Interface**.
2. Interface sends a request to the **API** (Backend Services).
3. API delegates tasks to **Nutrition Functions** or fetches third-party data from **External Services**.
4. Data is stored or retrieved from the **Database**.
5. Formatted response is sent back via the API to update the **User Interface**.
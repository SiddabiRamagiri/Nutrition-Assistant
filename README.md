# Nutrition Assistant

A MERN stack application designed to help users track their daily meals, calculate macronutrients, and manage their diet plans.

## Key Features
* **User Profiles:** Track personal metrics including weight, height, gender, and activity levels.
* **Diet Planning:** Create and manage customized diet plans with specific timeframes and goals.
* **Food Database & Search:** Retrieve accurate nutritional information (calories, carbohydrates, proteins, fats) for various food items.
* **Meal Logging:** Log daily meals categorized by type (e.g., Breakfast, Lunch, Dinner) along with specific portion sizes.
* **Macro Calculation:** Automatically calculate total nutrition facts consumed per meal to track progress.

## Roles and Responsibilities
* **Kavya Ulleru:** Team Lead
* **Ramagiri Siddabi:** Frontend Developer
* **Rohini Pullalacheruvu:** Backend Developer  
* **Shaik Ayesha:** Database Management
* **Shaik Masturunnisa:**Documentation

## User Flow
1. **Onboarding:** A user registers for an account and inputs their baseline physical metrics and activity level.
2. **Goal Setting:** The user establishes a target Diet Plan with a start and end date.
3. **Daily Tracking:** Throughout the day, the user initiates a new Meal (e.g., "Lunch").
4. **Food Entry:** The user searches the food database, selects an item, and inputs the quantity consumed.
5. **Review:** The system calculates the resulting macros (Nutrition Facts) and updates the user's dashboard to reflect their progress against their active Diet Plan.

## MVC Architecture Pattern
The Nutrition Assistant backend application follows the **Model-View-Controller (MVC)** architectural pattern, a software design approach that separates an application into three interconnected layers. This separation allows for modularity, easier maintenance, and scalability.

* **Model Layer (Data Layer):** Responsible for handling all data-related logic. This includes the definition of data schemas and the operations performed on the database using those schemas. The models are implemented using **Mongoose**, which provides a schema-based solution to model application data for MongoDB.
* **Controller Layer:** Acts as an intermediary between the view (routes) and the model. It receives incoming requests, processes the input (which may include validation or transformation), calls the appropriate methods from the model, and then returns a response to the client.
* **View Layer (Routing Layer):** In the context of a backend REST API, the View is implemented as the **routing layer**, where various endpoints are defined. These endpoints determine how the backend responds to different HTTP requests (GET, POST, PUT, DELETE) and are responsible for invoking the appropriate controller functions.

### Advantages of Using MVC in This Project
* **Separation of Concerns:** Each layer has a clearly defined responsibility, improving readability and maintainability.
* **Scalability:** New features can be added easily by creating new routes, controllers, and models.
* **Reusability:** Logic in controllers and models can be reused across multiple parts of the application.
* **Testing:** Each layer can be tested independently, especially the controllers and models.
* **Collaboration-Friendly:** Multiple developers can work simultaneously on different layers without conflict.

erDiagram
    USER ||--o{ MEAL : "has"
    USER ||--o{ DIET_PLAN : "creates"
    MEAL ||--o{ NUTRITION_FACT : "includes"
    DIET_PLAN ||--o{ NUTRITION_FACT : "includes"
    FOOD ||--o{ NUTRITION_FACT : "provides"

    USER {
        ObjectId _id
        Number weight
        Number height
        String gender
        String activityLevel
    }
    FOOD {
        ObjectId _id
        String name
        Number calories
        Number carbohydrates
        Number proteins
        Number fats
    }
    MEAL {
        ObjectId _id
        ObjectId userId
        Date date
    }
    DIET_PLAN {
        ObjectId _id
        ObjectId userId
        Date startDate
        Date endDate
    }
    NUTRITION_FACT {
        ObjectId _id
        ObjectId mealId
        ObjectId dietPlanId
    }
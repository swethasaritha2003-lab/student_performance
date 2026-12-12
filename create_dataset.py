
import pandas as pd

# Step 1: Create student data
data = {
    "Study_Hours": [
        2, 3, 4, 5, 6, 7, 8, 2, 3, 5,
        6, 7, 4, 8, 9, 3, 5, 6, 7, 9,
        1, 2, 4, 5, 8, 6, 7, 3, 9, 10
    ],

    "Attendance": [
        40, 50, 60, 70, 80, 90, 95, 45, 55, 75,
        85, 92, 65, 98, 96, 50, 72, 82, 88, 99,
        30, 42, 58, 68, 94, 78, 89, 48, 97, 100
    ],

    "Previous_Marks": [
        35, 40, 45, 55, 65, 75, 85, 30, 42, 58,
        68, 78, 48, 88, 92, 38, 52, 70, 80, 95,
        25, 32, 44, 54, 90, 66, 76, 36, 94, 98
    ],

    "Result": [
        "Fail", "Fail", "Fail", "Pass", "Pass",
        "Pass", "Pass", "Fail", "Fail", "Pass",
        "Pass", "Pass", "Fail", "Pass", "Pass",
        "Fail", "Fail", "Pass", "Pass", "Pass",
        "Fail", "Fail", "Fail", "Pass", "Pass",
        "Pass", "Pass", "Fail", "Pass", "Pass"
    ]
}

# Step 2: Convert data into a DataFrame
df = pd.DataFrame(data)

# Step 3: Display dataset
print(df)

# Step 4: Save dataset as CSV
df.to_csv("student_performance.csv", index=False)

print("\nDataset created successfully!")

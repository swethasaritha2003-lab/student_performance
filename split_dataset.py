
import pandas as pd

from sklearn.model_selection import train_test_split

# Step 1: Load cleaned dataset
df = pd.read_csv("cleaned_student_data.csv")

# Step 2: Separate input features (X)
X = df[["Study_Hours", "Attendance", "Previous_Marks"]]

# Step 3: Separate target output (y)
y = df["Result"]

# Step 4: Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Step 5: Display dataset sizes
print("Training Data:", X_train.shape)
print("Testing Data:", X_test.shape)

print("\nTraining Features:")
print(X_train)

print("\nTesting Features:")
print(X_test)

print("\nTraining Labels:")
print(y_train)

print("\nTesting Labels:")
print(y_test)

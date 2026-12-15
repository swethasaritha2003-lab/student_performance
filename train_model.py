import pandas as pd
import joblib
import matplotlib.pyplot as plt

from sklearn.metrics import accuracy_score
from sklearn.metrics import confusion_matrix
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.tree import DecisionTreeClassifier, plot_tree

# Step 1: Load cleaned dataset
df = pd.read_csv("cleaned_student_data.csv")

# Step 2: Separate input features
X = df[["Study_Hours", "Attendance", "Previous_Marks"]]

# Step 3: Separate target variable
y = df["Result"]

# Step 4: Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Step 5: Create Decision Tree model
model = DecisionTreeClassifier(
    random_state=42,
    max_depth=3,
    min_samples_leaf=8
)

# Step 6: Train the model
model.fit(X_train, y_train)

print("Model Training Completed Successfully!")

# Step 7: Display model information
print("\nModel Details:")
print(model)

# Step 8: Predict test data
predictions = model.predict(X_test)

print("\nActual Results:")
print(y_test.values)

print("\nPredicted Results:")
print(predictions)

# Step 9: Calculate accuracy
accuracy = accuracy_score(y_test, predictions)

print("\nModel Accuracy:")
print(accuracy * 100, "%")

# Step 10: Confusion Matrix
cm = confusion_matrix(
    y_test,
    predictions,
    labels=["Fail", "Pass"]
)

print("\nConfusion Matrix:")
print(cm)

# Step 11: Classification Report
print("\nClassification Report:")
print(classification_report(y_test, predictions))

# Step 11.1: 5-fold cross-validation (more reliable than a single split)
cv_scores = cross_val_score(
    DecisionTreeClassifier(random_state=42, max_depth=3, min_samples_leaf=8),
    X,
    y,
    cv=5
)

print("\nCross-Validation Accuracy (5-fold):")
print(cv_scores.round(3))
print("Average:", round(cv_scores.mean() * 100, 2), "%")

# Step 11.2: Feature importance
print("\nFeature Importance:")
for feature, importance in zip(X.columns, model.feature_importances_):
    print(feature, ":", round(importance, 3))

# Step 12: Save trained model
joblib.dump(model, "student_performance_model.pkl")

print("\nModel saved successfully!")

# Step 13: Visualize Decision Tree
plt.figure(figsize=(14, 8))

plot_tree(
    model,
    feature_names=X.columns,
    class_names=model.classes_,
    filled=True
)

plt.title("Student Performance Decision Tree")

plt.tight_layout()
plt.show()
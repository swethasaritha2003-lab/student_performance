
# # import joblib
# # import pandas as pd

# # # Load trained model
# # model = joblib.load("student_performance_model.pkl")

# # print("Model loaded successfully!")

# # # New student information
# # new_student = pd.DataFrame({
# #     "Study_Hours": [6],
# #     "Attendance": [80],
# #     "Previous_Marks": [65]
# # })

# # # Predict result
# # prediction = model.predict(new_student)

# # print("\nNew Student Details:")
# # print(new_student)

# # print("\nPredicted Student Result:", prediction[0])



# import pandas as pd
# import joblib

# # Step 1: Load the trained model
# model = joblib.load("student_performance_model.pkl")

# print("Model loaded successfully!")

# # Step 2: Create details for multiple students
# new_students = pd.DataFrame({
#     "Study_Hours": [6, 2, 8, 4, 1],
#     "Attendance": [80, 50, 95, 70, 30],
#     "Previous_Marks": [65, 35, 90, 55, 20]
# })

# # Step 3: Predict the results
# predictions = model.predict(new_students)

# # Step 4: Display student details and predictions
# new_students["Predicted_Result"] = predictions

# print("\nMultiple Student Predictions:")
# print(new_students)



import pandas as pd
import joblib
from sklearn.tree import export_text

# Step 1: Load the trained model
model = joblib.load("student_performance_model.pkl")

print("Model loaded successfully!")

# Step 2: Get student details from the user
print("\nEnter Student Details:")

study_hours = float(input("Enter Study Hours: "))
attendance = float(input("Enter Attendance: "))
previous_marks = float(input("Enter Previous Marks: "))

# Step 3: Create a DataFrame
student = pd.DataFrame({
    "Study_Hours": [study_hours],
    "Attendance": [attendance],
    "Previous_Marks": [previous_marks]
})

# Step 4: Predict the result
prediction = model.predict(student)

# Step 5: Display the result
print("\nStudent Details:")
print(student)

print("\nPredicted Student Result:", prediction[0])
print("\nFeature Importances:")
print(model.feature_importances_)

print("\nDecision Tree Rules:")
print(export_text(model, feature_names=[
    "Study_Hours",
    "Attendance",
    "Previous_Marks"
]))
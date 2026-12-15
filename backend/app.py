# # from fastapi import FastAPI
# from fastapi import FastAPI, Depends, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# import pandas as pd
# import joblib
# from datetime import datetime, timezone
# # from database import client
# from database import client, db
# from routes.student_routes import router as student_router
# from routes.teacher_routes import router as teacher_router
# from routes.class_routes import router as class_router
# from routes.assignment_routes import router as assignment_router
# # from routes.auth_routes import router as auth_router
# # from routes.auth_routes import router as auth_router, require_admin
# from routes.auth_routes import require_teacher
# from routes.academic_routes import router as academic_router

# from routes.auth_routes import (
#     router as auth_router,
#     require_admin,
#     require_teacher
# )
# app = FastAPI()
# app.include_router(student_router)
# app.include_router(teacher_router)
# app.include_router(class_router)
# app.include_router(assignment_router)
# app.include_router(auth_router)
# app.include_router(academic_router)

# @app.get("/test-db")
# def test_db():
#     try:
#         client.admin.command("ping")
#         return {
#             "status": "success",
#             "message": "MongoDB connected successfully!"
#         }
#     except Exception as e:
#         return {
#             "status": "error",
#             "message": str(e)
#         }

# # Admin Dashboard Statistics API
# @app.get("/admin/stats")
# def get_admin_stats(current_admin: dict = Depends(require_admin)):

#     students_collection = db["students"]
#     teachers_collection = db["teachers"]
#     classes_collection = db["classes"]
#     assignments_collection = db["teacherAssignments"]

#     return {
#         "total_students": students_collection.count_documents({}),
#         "total_teachers": teachers_collection.count_documents({}),
#         "total_classes": classes_collection.count_documents({}),
#         "total_assignments": assignments_collection.count_documents({})
#     }

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Load the trained ML model
# model = joblib.load("../student_performance_model.pkl")
# # MongoDB Predictions Collection
# predictions_collection = db["predictions"]


# # Define the input data structure
# # class StudentData(BaseModel):
# #     study_hours: float
# #     attendance: float
# #     previous_marks: float

# class StudentData(BaseModel):
#     student_id: str 
#     # study_hours: float | None = None
#     # attendance: float | None = None
#     # previous_marks: float | None = None



# # Admin Teacher Performance Analytics API
# @app.get("/admin/teacher-performance")
# def get_teacher_performance(
#     current_admin: dict = Depends(require_admin)
# ):
#     teachers_collection = db["teachers"]

#     teachers = list(
#         teachers_collection.find({}, {"_id": 0})
#     )

#     performance_data = []

#     for teacher in teachers:
#         teacher_id = teacher.get("teacher_id")

#         # Get this teacher's predictions,
#         # latest prediction first
#         predictions = list(
#             predictions_collection.find(
#                 {"teacher_id": teacher_id},
#                 {"_id": 0}
#             ).sort("prediction_date", -1)
#         )

#         # Keep only the latest prediction for each student
#         latest_predictions = {}

#         for prediction in predictions:
#             student_id = prediction.get("student_id")

#             if student_id and student_id not in latest_predictions:
#                 latest_predictions[student_id] = prediction

#         total_students = len(latest_predictions)

#         pass_count = sum(
#             1 for prediction in latest_predictions.values()
#             if prediction.get("predicted_result", "").lower() == "pass"
#         )

#         fail_count = sum(
#             1 for prediction in latest_predictions.values()
#             if prediction.get("predicted_result", "").lower() == "fail"
#         )

#         if total_students == 0:
#             pass_percentage = None
#             fail_percentage = None
#             performance_status = "No prediction data"

#         else:
#             pass_percentage = round(
#                 (pass_count / total_students) * 100, 2
#             )

#             fail_percentage = round(
#                 (fail_count / total_students) * 100, 2
#             )

#             if pass_percentage >= 85:
#                 performance_status = "Excellent"
#             elif pass_percentage >= 70:
#                 performance_status = "Good"
#             elif pass_percentage >= 50:
#                 performance_status = "Average"
#             else:
#                 performance_status = "Needs Improvement"

#         performance_data.append({
#             "teacher_id": teacher_id,
#             "teacher_name": teacher.get("full_name"),
#             "total_students": total_students,
#             "pass_count": pass_count,
#             "fail_count": fail_count,
#             "pass_percentage": pass_percentage,
#             "fail_percentage": fail_percentage,
#             "performance_status": performance_status
#         })

#     return {
#         "total_teachers": len(performance_data),
#         "teacher_performance": performance_data
#     }


# # Home API
# @app.get("/")
# def home():
#     return {
#         "message": "Student Performance Prediction API is running!"
#     }

# @app.post("/predict")
# def predict(
#     data: StudentData,
#     current_teacher: dict = Depends(require_teacher)
# ):

#     # Get selected student
#     student = db["students"].find_one(
#         {"student_id": data.student_id},
#         {"_id": 0}
#     )

#     if not student:
#         raise HTTPException(
#             status_code=404,
#             detail="Student not found"
#         )

#     teacher_id = current_teacher["teacher_id"]

#     # Check whether this student belongs to
#     # a class and section assigned to this teacher
#     assignment = db["teacherAssignments"].find_one({
#         "teacher_id": teacher_id,
#         "class_name": student["class_name"],
#         "section": student["section"]
#     })

#     if not assignment:
#         raise HTTPException(
#             status_code=403,
#             detail="You are not assigned to this student's class"
#         )

#     # # Get student's academic details
#     # study_hours = student["study_hours"]
#     # attendance = student["attendance"]
#     # previous_marks = student["previous_marks"]

#     # # Prepare input for ML model
#     # student_data = pd.DataFrame({
#     #     "Study_Hours": [study_hours],
#     #     "Attendance": [attendance],
#     #     "Previous_Marks": [previous_marks]
#     # })

#     # # Generate prediction
#     # prediction = model.predict(student_data)
#     # predicted_result = str(prediction[0])

#     # Check whether academic details are available
#     required_fields = [
#         "study_hours",
#         "attendance",
#         "previous_marks"
#     ]

#     missing_fields = [
#         field for field in required_fields
#         if field not in student or student[field] is None
#     ]

#     if missing_fields:
#         raise HTTPException(
#             status_code=400,
#             detail="Please update the student's academic details before generating prediction."
#         )

#     # Get student's academic details
#     study_hours = student["study_hours"]
#     attendance = student["attendance"]
#     previous_marks = student["previous_marks"]

#     # Prepare input for ML model
#     student_data = pd.DataFrame({
#         "Study_Hours": [study_hours],
#         "Attendance": [attendance],
#         "Previous_Marks": [previous_marks]
#     })

#     # Generate prediction
#     prediction = model.predict(student_data)
#     predicted_result = str(prediction[0])

#     # Save prediction
#     prediction_record = {
#         "student_id": data.student_id,
#         "student_name": student["full_name"],
#         "teacher_id": teacher_id,
#         "teacher_name": current_teacher["full_name"],
#         "study_hours": study_hours,
#         "attendance": attendance,
#         "previous_marks": previous_marks,
#         "predicted_result": predicted_result,
#         "prediction_date": datetime.now(timezone.utc)
#     }

#     predictions_collection.insert_one(prediction_record)

#     return {
#         "student_id": data.student_id,
#         "student_name": student["full_name"],
#         "study_hours": study_hours,
#         "attendance": attendance,
#         "previous_marks": previous_marks,
#         "predicted_result": predicted_result,
#         "message": "Prediction saved successfully!"
#     }

# # Prediction History API
# @app.get("/predictions/")
# def get_prediction_history(
#     current_admin: dict = Depends(require_admin)
# ):

#     predictions = list(
#         predictions_collection.find().sort("prediction_date", -1)
#     )

#     for prediction in predictions:
#         prediction["_id"] = str(prediction["_id"])

#     return {
#         "total_predictions": len(predictions),
#         "predictions": predictions
#     }


# @app.get("/teacher/predictions/")
# def get_teacher_prediction_history(
#     current_teacher: dict = Depends(require_teacher)
# ):
#     teacher_id = current_teacher["teacher_id"]

#     predictions = list(
#         predictions_collection.find(
#             {"teacher_id": teacher_id},
#             {"_id": 0}
#         ).sort("prediction_date", -1)
#     )

#     for prediction in predictions:
#         if prediction.get("prediction_date"):
#             prediction["prediction_date"] = (
#                 prediction["prediction_date"].isoformat()
#             )

#     return {
#         "total_predictions": len(predictions),
#         "predictions": predictions
#     }


# from fastapi import FastAPI
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib
from datetime import datetime, timezone
# from database import client
from database import client, db
from routes.student_routes import router as student_router
from routes.teacher_routes import router as teacher_router
from routes.class_routes import router as class_router
from routes.assignment_routes import router as assignment_router
# from routes.auth_routes import router as auth_router
# from routes.auth_routes import router as auth_router, require_admin
from routes.auth_routes import require_teacher
from routes.academic_routes import router as academic_router

from routes.auth_routes import (
    router as auth_router,
    require_admin,
    require_teacher
)
app = FastAPI()
app.include_router(student_router)
app.include_router(teacher_router)
app.include_router(class_router)
app.include_router(assignment_router)
app.include_router(auth_router)
app.include_router(academic_router)

@app.get("/test-db")
def test_db():
    try:
        client.admin.command("ping")
        return {
            "status": "success",
            "message": "MongoDB connected successfully!"
        }
    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }

# Admin Dashboard Statistics API
@app.get("/admin/stats")
def get_admin_stats(current_admin: dict = Depends(require_admin)):

    students_collection = db["students"]
    teachers_collection = db["teachers"]
    classes_collection = db["classes"]
    assignments_collection = db["teacherAssignments"]

    return {
        "total_students": students_collection.count_documents({}),
        "total_teachers": teachers_collection.count_documents({}),
        "total_classes": classes_collection.count_documents({}),
        "total_assignments": assignments_collection.count_documents({})
    }

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained ML model
model = joblib.load("../student_performance_model.pkl")
# MongoDB Predictions Collection
predictions_collection = db["predictions"]


# Define the input data structure
# class StudentData(BaseModel):
#     study_hours: float
#     attendance: float
#     previous_marks: float

class StudentData(BaseModel):
    student_id: str 
    # study_hours: float | None = None
    # attendance: float | None = None
    # previous_marks: float | None = None



# Admin Teacher Performance Analytics API
@app.get("/admin/teacher-performance")
def get_teacher_performance(
    current_admin: dict = Depends(require_admin)
):
    teachers_collection = db["teachers"]

    teachers = list(
        teachers_collection.find({}, {"_id": 0})
    )

    performance_data = []

    for teacher in teachers:
        teacher_id = teacher.get("teacher_id")

        # Get this teacher's predictions,
        # latest prediction first
        predictions = list(
            predictions_collection.find(
                {"teacher_id": teacher_id},
                {"_id": 0}
            ).sort("prediction_date", -1)
        )

        # Keep only the latest prediction for each student
        latest_predictions = {}

        for prediction in predictions:
            student_id = prediction.get("student_id")

            if student_id and student_id not in latest_predictions:
                latest_predictions[student_id] = prediction

        total_students = len(latest_predictions)

        pass_count = sum(
            1 for prediction in latest_predictions.values()
            if prediction.get("predicted_result", "").lower() == "pass"
        )

        fail_count = sum(
            1 for prediction in latest_predictions.values()
            if prediction.get("predicted_result", "").lower() == "fail"
        )

        if total_students == 0:
            pass_percentage = None
            fail_percentage = None
            performance_status = "No prediction data"

        else:
            pass_percentage = round(
                (pass_count / total_students) * 100, 2
            )

            fail_percentage = round(
                (fail_count / total_students) * 100, 2
            )

            if pass_percentage >= 85:
                performance_status = "Excellent"
            elif pass_percentage >= 70:
                performance_status = "Good"
            elif pass_percentage >= 50:
                performance_status = "Average"
            else:
                performance_status = "Needs Improvement"

        performance_data.append({
            "teacher_id": teacher_id,
            "teacher_name": teacher.get("full_name"),
            "total_students": total_students,
            "pass_count": pass_count,
            "fail_count": fail_count,
            "pass_percentage": pass_percentage,
            "fail_percentage": fail_percentage,
            "performance_status": performance_status
        })

    return {
        "total_teachers": len(performance_data),
        "teacher_performance": performance_data
    }


# Home API
@app.get("/")
def home():
    return {
        "message": "Student Performance Prediction API is running!"
    }

@app.post("/predict")
def predict(
    data: StudentData,
    current_teacher: dict = Depends(require_teacher)
):

    # Get selected student
    student = db["students"].find_one(
        {"student_id": data.student_id},
        {"_id": 0}
    )

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    teacher_id = current_teacher["teacher_id"]

    # Check whether this student belongs to
    # a class and section assigned to this teacher
    assignment = db["teacherAssignments"].find_one({
        "teacher_id": teacher_id,
        "class_name": student["class_name"],
        "section": student["section"]
    })

    if not assignment:
        raise HTTPException(
            status_code=403,
            detail="You are not assigned to this student's class"
        )

    # Check whether academic details are available
    required_fields = [
        "study_hours",
        "attendance",
        "previous_marks"
    ]

    missing_fields = [
        field for field in required_fields
        if field not in student or student[field] is None
    ]

    if missing_fields:
        raise HTTPException(
            status_code=400,
            detail="Please update the student's academic details before generating prediction."
        )

    # Get student's academic details
    study_hours = student["study_hours"]
    attendance = student["attendance"]
    previous_marks = student["previous_marks"]

    # Prepare input for ML model
    student_data = pd.DataFrame({
        "Study_Hours": [study_hours],
        "Attendance": [attendance],
        "Previous_Marks": [previous_marks]
    })

    # Generate prediction
    prediction = model.predict(student_data)
    predicted_result = str(prediction[0])

    # Confidence and risk level (based on the model's Pass probability)
    probabilities = model.predict_proba(student_data)[0]
    pass_probability = float(
        probabilities[list(model.classes_).index("Pass")]
    )
    confidence = round(float(max(probabilities)) * 100, 1)

    if pass_probability >= 0.75:
        risk_level = "Low"
    elif pass_probability >= 0.45:
        risk_level = "Medium"
    else:
        risk_level = "High"

    # Save prediction
    prediction_record = {
        "student_id": data.student_id,
        "student_name": student["full_name"],
        "teacher_id": teacher_id,
        "teacher_name": current_teacher["full_name"],
        "study_hours": study_hours,
        "attendance": attendance,
        "previous_marks": previous_marks,
        "predicted_result": predicted_result,
        "confidence": confidence,
        "risk_level": risk_level,
        "prediction_date": datetime.now(timezone.utc)
    }

    predictions_collection.insert_one(prediction_record)

    return {
        "student_id": data.student_id,
        "student_name": student["full_name"],
        "study_hours": study_hours,
        "attendance": attendance,
        "previous_marks": previous_marks,
        "predicted_result": predicted_result,
        "confidence": confidence,
        "risk_level": risk_level,
        "message": "Prediction saved successfully!"
    }

# Prediction History API
@app.get("/predictions/")
def get_prediction_history(
    current_admin: dict = Depends(require_admin)
):

    predictions = list(
        predictions_collection.find().sort("prediction_date", -1)
    )

    for prediction in predictions:
        prediction["_id"] = str(prediction["_id"])

    return {
        "total_predictions": len(predictions),
        "predictions": predictions
    }


@app.get("/teacher/predictions/")
def get_teacher_prediction_history(
    current_teacher: dict = Depends(require_teacher)
):
    teacher_id = current_teacher["teacher_id"]

    predictions = list(
        predictions_collection.find(
            {"teacher_id": teacher_id},
            {"_id": 0}
        ).sort("prediction_date", -1)
    )

    for prediction in predictions:
        if prediction.get("prediction_date"):
            prediction["prediction_date"] = (
                prediction["prediction_date"].isoformat()
            )

    return {
        "total_predictions": len(predictions),
        "predictions": predictions
    }
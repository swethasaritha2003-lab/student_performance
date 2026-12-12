
# from fastapi import APIRouter, HTTPException, Depends
# from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
# from pydantic import BaseModel, Field
# from typing import Literal
# import secrets
# from database import db

# from utils.auth import (
#     hash_password,
#     verify_password,
#     create_access_token,
#     decode_access_token
# )


# router = APIRouter(
#     prefix="/auth",
#     tags=["Authentication"]
# )

# users_collection = db["users"]
# teachers_collection = db["teachers"]
# students_collection = db["students"]

# security = HTTPBearer()


# # ==========================================
# # REQUEST MODELS
# # ==========================================

# class AdminRegisterRequest(BaseModel):
#     full_name: str
#     email: str
#     password: str = Field(min_length=8)


# class LoginRequest(BaseModel):
#     email: str
#     password: str


# # class UserCreateRequest(BaseModel):
# #     role: Literal["Teacher", "Student"]
# #     reference_id: str
# #     password: str = Field(min_length=8)

# class UserCreateRequest(BaseModel):
#     role: Literal["Teacher", "Student"]
#     reference_id: str

# # ==========================================
# # GET CURRENT USER
# # ==========================================

# def get_current_user(
#     credentials: HTTPAuthorizationCredentials = Depends(security)
# ):

#     token = credentials.credentials

#     payload = decode_access_token(token)

#     if not payload:
#         raise HTTPException(
#             status_code=401,
#             detail="Invalid or expired token"
#         )

#     email = payload.get("sub")

#     if not email:
#         raise HTTPException(
#             status_code=401,
#             detail="Invalid token payload"
#         )

#     user = users_collection.find_one({
#         "email": email
#     })

#     if not user:
#         raise HTTPException(
#             status_code=401,
#             detail="User account not found"
#         )

#     return {
#         "email": user["email"],
#         "full_name": user["full_name"],
#         "role": user["role"],
#          "teacher_id": user.get("teacher_id"),
#     "student_id": user.get("student_id")
#     }


# # ==========================================
# # ADMIN AUTHORIZATION
# # ==========================================

# def require_admin(
#     current_user: dict = Depends(get_current_user)
# ):

#     if current_user["role"] != "Admin":
#         raise HTTPException(
#             status_code=403,
#             detail="Only Admin can perform this action"
#         )

#     return current_user

# # ==========================================
# # TEACHER AUTHORIZATION
# # ==========================================

# def require_teacher(
#     current_user: dict = Depends(get_current_user)
# ):

#     if current_user["role"] != "Teacher":
#         raise HTTPException(
#             status_code=403,
#             detail="Only Teachers can generate predictions"
#         )

#     if not current_user.get("teacher_id"):
#         raise HTTPException(
#             status_code=403,
#             detail="Teacher account is not properly linked"
#         )

#     return current_user

# # ==========================================
# # STUDENT AUTHORIZATION
# # ==========================================

# def require_student(
#     current_user: dict = Depends(get_current_user)
# ):
#     if current_user["role"] != "Student":
#         raise HTTPException(
#             status_code=403,
#             detail="Only students can access this information"
#         )

#     if not current_user.get("student_id"):
#         raise HTTPException(
#             status_code=403,
#             detail="Student account is not properly linked"
#         )

#     return current_user

# # ==========================================
# # FIRST ADMIN REGISTRATION
# # ==========================================

# @router.post("/register-admin")
# def register_admin(admin_data: AdminRegisterRequest):

#     # Allow only the first Admin account
#     if users_collection.count_documents({"role": "Admin"}) > 0:
#         raise HTTPException(
#             status_code=403,
#             detail="Admin account already exists"
#         )

#     email = admin_data.email.strip().lower()

#     if not email:
#         raise HTTPException(
#             status_code=400,
#             detail="Email is required"
#         )

#     if users_collection.find_one({"email": email}):
#         raise HTTPException(
#             status_code=400,
#             detail="Email already registered"
#         )

#     user = {
#         "full_name": admin_data.full_name.strip(),
#         "email": email,
#         "password": hash_password(admin_data.password),
#         "role": "Admin"
#     }

#     users_collection.insert_one(user)

#     return {
#         "message": "Admin account created successfully!"
#     }


# # ==========================================
# # USER LOGIN
# # ==========================================

# # @router.post("/login")
# # def login(login_data: LoginRequest):

# #     email = login_data.email.strip().lower()

# #     user = users_collection.find_one({
# #         "email": email
# #     })

# #     if not user or not verify_password(
# #         login_data.password,
# #         user["password"]
# #     ):
# #         raise HTTPException(
# #             status_code=401,
# #             detail="Invalid email or password"
# #         )

# #     access_token = create_access_token({
# #         "sub": user["email"],
# #         "role": user["role"]
# #     })

# #     return {
# #         "message": "Login successful",
# #         "access_token": access_token,
# #         "token_type": "bearer",
# #         "role": user["role"],
# #         "full_name": user["full_name"]
# #     }


# @router.post("/login")
# def login(login_data: LoginRequest):

#     email = login_data.email.strip().lower()

#     user = users_collection.find_one({
#         "email": email
#     })

#     if not user or not verify_password(
#         login_data.password,
#         user["password"]
#     ):
#         raise HTTPException(
#             status_code=401,
#             detail="Invalid email or password"
#         )

#     access_token = create_access_token({
#         "sub": user["email"],
#         "role": user["role"]
#     })

#     return {
#         "message": "Login successful",
#         "access_token": access_token,
#         "token_type": "bearer",
#         "role": user["role"],
#         "full_name": user["full_name"],
#         "must_change_password": user.get("must_change_password", False)
#     }

# class ChangePasswordRequest(BaseModel):
#     current_password: str
#     new_password: str = Field(min_length=8)


#     # ==========================================
# # CHANGE PASSWORD
# # ==========================================

# @router.post("/change-password")
# def change_password(
#     password_data: ChangePasswordRequest,
#     current_user: dict = Depends(get_current_user)
# ):

#     user = users_collection.find_one({
#         "email": current_user["email"]
#     })

#     if not user or not verify_password(
#         password_data.current_password,
#         user["password"]
#     ):
#         raise HTTPException(
#             status_code=400,
#             detail="Current password is incorrect"
#         )

#     if password_data.current_password == password_data.new_password:
#         raise HTTPException(
#             status_code=400,
#             detail="New password must be different from current password"
#         )

#     users_collection.update_one(
#         {"email": current_user["email"]},
#         {
#             "$set": {
#                 "password": hash_password(password_data.new_password),
#                 "must_change_password": False
#             }
#         }
#     )

#     return {
#         "message": "Password changed successfully!"
#     }
# # ==========================================
# # GET LOGGED-IN USER
# # ==========================================

# @router.get("/me")
# def get_me(
#     current_user: dict = Depends(get_current_user)
# ):

#     return current_user


# # ==========================================
# # ADMIN CREATES TEACHER / STUDENT ACCOUNT
# # ==========================================

# # @router.post("/create-user")
# # def create_user(
# #     user_data: UserCreateRequest,
# #     current_admin: dict = Depends(require_admin)
# # ):

# #     # Find the existing Teacher or Student record
# #     if user_data.role == "Teacher":

# #         existing_record = teachers_collection.find_one({
# #             "teacher_id": user_data.reference_id
# #         })

# #         if not existing_record:
# #             raise HTTPException(
# #                 status_code=404,
# #                 detail="Teacher record not found"
# #             )

# #     else:

# #         existing_record = students_collection.find_one({
# #             "student_id": user_data.reference_id
# #         })

# #         if not existing_record:
# #             raise HTTPException(
# #                 status_code=404,
# #                 detail="Student record not found"
# #             )

# #     # Get email and name from the existing record
# #     email = existing_record["email"].strip().lower()
# #     full_name = existing_record["full_name"]

# #     # Check duplicate account
# #     if users_collection.find_one({"email": email}):
# #         raise HTTPException(
# #             status_code=400,
# #             detail="An account already exists for this email"
# #         )

# #     # Prepare user account
# #     # new_user = {
# #     #     "full_name": full_name,
# #     #     "email": email,
# #     #     "password": hash_password(user_data.password),
# #     #     "role": user_data.role
# #     # }

# #     # Generate an individual temporary password
# # temporary_password = secrets.token_urlsafe(9)

# # # Prepare user account
# # new_user = {
# #     "full_name": full_name,
# #     "email": email,
# #     "password": hash_password(temporary_password),
# #     "role": user_data.role,
# #     "must_change_password": True
# # }

# #     # Link account to its original record
# #     if user_data.role == "Teacher":
# #         new_user["teacher_id"] = user_data.reference_id
# #     else:
# #         new_user["student_id"] = user_data.reference_id

# #     users_collection.insert_one(new_user)

# #     # return {
# #     #     "message": f"{user_data.role} account created successfully!",
# #     #     "full_name": full_name,
# #     #     "email": email,
# #     #     "role": user_data.role
# #     # }

# #     return {
# #     "message": f"{user_data.role} account created successfully!",
# #     "full_name": full_name,
# #     "email": email,
# #     "role": user_data.role,
# #     "temporary_password": temporary_password
# # }


# @router.post("/create-user")
# def create_user(
#     user_data: UserCreateRequest,
#     current_admin: dict = Depends(require_admin)
# ):

#     # Find the existing Teacher or Student record
#     if user_data.role == "Teacher":

#         existing_record = teachers_collection.find_one({
#             "teacher_id": user_data.reference_id
#         })

#         if not existing_record:
#             raise HTTPException(
#                 status_code=404,
#                 detail="Teacher record not found"
#             )

#     else:

#         existing_record = students_collection.find_one({
#             "student_id": user_data.reference_id
#         })

#         if not existing_record:
#             raise HTTPException(
#                 status_code=404,
#                 detail="Student record not found"
#             )

#     # Get email and name from the existing record
#     email = existing_record["email"].strip().lower()
#     full_name = existing_record["full_name"]

#     # Check duplicate account
#     if users_collection.find_one({"email": email}):
#         raise HTTPException(
#             status_code=400,
#             detail="An account already exists for this email"
#         )

#     # Generate an individual temporary password
#     temporary_password = secrets.token_urlsafe(9)

#     # Prepare user account
#     new_user = {
#         "full_name": full_name,
#         "email": email,
#         "password": hash_password(temporary_password),
#         "role": user_data.role,
#         "must_change_password": True
#     }

#     # Link account to its original record
#     if user_data.role == "Teacher":
#         new_user["teacher_id"] = user_data.reference_id
#     else:
#         new_user["student_id"] = user_data.reference_id

#     users_collection.insert_one(new_user)

#     return {
#         "message": f"{user_data.role} account created successfully!",
#         "full_name": full_name,
#         "email": email,
#         "role": user_data.role,
#         "temporary_password": temporary_password
#     }


# @router.get("/me/student")
# def get_student_profile(current_user: dict = Depends(get_current_user)):
#     if current_user["role"] != "Student":
#         raise HTTPException(
#             status_code=403,
#             detail="Only students can access this profile"
#         )

#     user_record = users_collection.find_one({
#         "email": current_user["email"]
#     })

#     student_id = user_record.get("student_id") if user_record else None

#     if not student_id:
#         raise HTTPException(
#             status_code=404,
#             detail="Student account details not found"
#         )

#     student = students_collection.find_one(
#         {"student_id": student_id},
#         {"_id": 0}
#     )

#     if not student:
#         raise HTTPException(
#             status_code=404,
#             detail="Student record not found"
#         )

#     return student

# @router.get("/me/student/prediction")
# def get_student_prediction(
#     current_student: dict = Depends(require_student)
# ):
#     student_id = current_student["student_id"]

#     predictions_collection = db["predictions"]

#     prediction = predictions_collection.find_one(
#         {"student_id": student_id},
#         {"_id": 0},
#         sort=[("prediction_date", -1)]
#     )

#     if not prediction:
#         return {
#             "has_prediction": False,
#             "message": "No prediction has been generated yet.",
#             "prediction": None
#         }

#     prediction_date = prediction.get("prediction_date")

#     if hasattr(prediction_date, "isoformat"):
#         prediction["prediction_date"] = prediction_date.isoformat()

#     return {
#         "has_prediction": True,
#         "prediction": prediction
#     }

# @router.get("/me/teacher")
# def get_teacher_profile(current_user: dict = Depends(get_current_user)):

#     if current_user["role"] != "Teacher":
#         raise HTTPException(
#             status_code=403,
#             detail="Only teachers can access this profile"
#         )

#     user_record = users_collection.find_one({
#         "email": current_user["email"]
#     })

#     if not user_record or not user_record.get("teacher_id"):
#         raise HTTPException(
#             status_code=404,
#             detail="Teacher account details not found"
#         )

#     teacher_id = user_record["teacher_id"]

#     teacher = teachers_collection.find_one(
#         {"teacher_id": teacher_id},
#         {"_id": 0}
#     )

#     if not teacher:
#         raise HTTPException(
#             status_code=404,
#             detail="Teacher record not found"
#         )

#     teacher_assignments_collection = db["teacherAssignments"]

#     assignments = list(
#         teacher_assignments_collection.find(
#             {"teacher_id": teacher_id},
#             {"_id": 0}
#         )
#     )

#     student_filters = [
#         {
#             "class_name": assignment["class_name"],
#             "section": assignment["section"]
#         }
#         for assignment in assignments
#     ]

#     students = []

#     if student_filters:
#         students = list(
#             students_collection.find(
#                 {"$or": student_filters},
#                 {"_id": 0}
#             )
#         )

#     return {
#         "teacher": teacher,
#         "assignments": assignments,
#         "students": students
#     }

# @router.get("/me/student/prediction-history")
# def get_student_prediction_history(
#     current_student: dict = Depends(require_student)
# ):
#     student_id = current_student["student_id"]

#     predictions_collection = db["predictions"]

#     predictions = list(
#         predictions_collection.find(
#             {"student_id": student_id},
#             {"_id": 0}
#         ).sort("prediction_date", -1)
#     )

#     for prediction in predictions:
#         prediction_date = prediction.get("prediction_date")

#         if hasattr(prediction_date, "isoformat"):
#             prediction["prediction_date"] = prediction_date.isoformat()

#     return {
#         "total_predictions": len(predictions),
#         "predictions": predictions
#     }

#     # ==========================================
# # CONTINUE WITH CURRENT PASSWORD
# # ==========================================

# @router.post("/continue-with-current-password")
# def continue_with_current_password(
#     current_user: dict = Depends(get_current_user)
# ):

#     users_collection.update_one(
#         {"email": current_user["email"]},
#         {
#             "$set": {
#                 "must_change_password": False
#             }
#         }
#     )

#     return {
#         "message": "You can continue using your current password."
#     }




from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, Field
from typing import Literal

from database import db

from utils.auth import (
    hash_password,
    verify_password,
    create_access_token,
    decode_access_token
)


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

users_collection = db["users"]
teachers_collection = db["teachers"]
students_collection = db["students"]

security = HTTPBearer()


# ==========================================
# REQUEST MODELS
# ==========================================

class AdminRegisterRequest(BaseModel):
    full_name: str
    email: str
    password: str = Field(min_length=8)


class LoginRequest(BaseModel):
    email: str
    password: str


class UserCreateRequest(BaseModel):
    role: Literal["Teacher", "Student"]
    reference_id: str


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8)

class ResetUserPasswordRequest(BaseModel):
    role: Literal["Teacher", "Student"]
    reference_id: str

# ==========================================
# GET CURRENT USER
# ==========================================

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    payload = decode_access_token(token)

    if not payload:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    email = payload.get("sub")

    if not email:
        raise HTTPException(
            status_code=401,
            detail="Invalid token payload"
        )

    user = users_collection.find_one({
        "email": email
    })

    if not user:
        raise HTTPException(
            status_code=401,
            detail="User account not found"
        )

    return {
        "email": user["email"],
        "full_name": user["full_name"],
        "role": user["role"],
        "teacher_id": user.get("teacher_id"),
        "student_id": user.get("student_id")
    }


# ==========================================
# ADMIN AUTHORIZATION
# ==========================================

def require_admin(
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] != "Admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can perform this action"
        )

    return current_user


# ==========================================
# TEACHER AUTHORIZATION
# ==========================================

def require_teacher(
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] != "Teacher":
        raise HTTPException(
            status_code=403,
            detail="Only Teachers can generate predictions"
        )

    if not current_user.get("teacher_id"):
        raise HTTPException(
            status_code=403,
            detail="Teacher account is not properly linked"
        )

    return current_user


# ==========================================
# STUDENT AUTHORIZATION
# ==========================================

def require_student(
    current_user: dict = Depends(get_current_user)
):
    if current_user["role"] != "Student":
        raise HTTPException(
            status_code=403,
            detail="Only students can access this information"
        )

    if not current_user.get("student_id"):
        raise HTTPException(
            status_code=403,
            detail="Student account is not properly linked"
        )

    return current_user


# ==========================================
# FIRST ADMIN REGISTRATION
# ==========================================

@router.post("/register-admin")
def register_admin(admin_data: AdminRegisterRequest):

    if users_collection.count_documents({"role": "Admin"}) > 0:
        raise HTTPException(
            status_code=403,
            detail="Admin account already exists"
        )

    email = admin_data.email.strip().lower()

    if not email:
        raise HTTPException(
            status_code=400,
            detail="Email is required"
        )

    if users_collection.find_one({"email": email}):
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    user = {
        "full_name": admin_data.full_name.strip(),
        "email": email,
        "password": hash_password(admin_data.password),
        "role": "Admin"
    }

    users_collection.insert_one(user)

    return {
        "message": "Admin account created successfully!"
    }


# ==========================================
# USER LOGIN
# ==========================================

@router.post("/login")
def login(login_data: LoginRequest):

    email = login_data.email.strip().lower()

    user = users_collection.find_one({
        "email": email
    })

    if not user or not verify_password(
        login_data.password,
        user["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token({
        "sub": user["email"],
        "role": user["role"]
    })

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "role": user["role"],
        "full_name": user["full_name"],
        "must_change_password": user.get("must_change_password", False)
    }


# ==========================================
# CHANGE PASSWORD
# ==========================================

@router.post("/change-password")
def change_password(
    password_data: ChangePasswordRequest,
    current_user: dict = Depends(get_current_user)
):

    user = users_collection.find_one({
        "email": current_user["email"]
    })

    if not user or not verify_password(
        password_data.current_password,
        user["password"]
    ):
        raise HTTPException(
            status_code=400,
            detail="Current password is incorrect"
        )

    if password_data.current_password == password_data.new_password:
        raise HTTPException(
            status_code=400,
            detail="New password must be different from current password"
        )

    users_collection.update_one(
        {"email": current_user["email"]},
        {
            "$set": {
                "password": hash_password(password_data.new_password),
                "must_change_password": False
            }
        }
    )

    return {
        "message": "Password changed successfully!"
    }


# ==========================================
# GET LOGGED-IN USER
# ==========================================

@router.get("/me")
def get_me(
    current_user: dict = Depends(get_current_user)
):
    return current_user


# ==========================================
# ADMIN CREATES TEACHER / STUDENT ACCOUNT
# ==========================================

@router.post("/create-user")
def create_user(
    user_data: UserCreateRequest,
    current_admin: dict = Depends(require_admin)
):

    # Find the existing Teacher or Student record
    if user_data.role == "Teacher":

        existing_record = teachers_collection.find_one({
            "teacher_id": user_data.reference_id
        })

        if not existing_record:
            raise HTTPException(
                status_code=404,
                detail="Teacher record not found"
            )

    else:

        existing_record = students_collection.find_one({
            "student_id": user_data.reference_id
        })

        if not existing_record:
            raise HTTPException(
                status_code=404,
                detail="Student record not found"
            )

    # Get email and name
    email = existing_record["email"].strip().lower()
    full_name = existing_record["full_name"]

    # Check duplicate account
    if users_collection.find_one({"email": email}):
        raise HTTPException(
            status_code=400,
            detail="An account already exists for this email"
        )

    # Generate default password based on role
    if user_data.role == "Teacher":
        temporary_password = "Teacher@123"
    else:
        temporary_password = "Student@123"

    # Prepare user account
    new_user = {
        "full_name": full_name,
        "email": email,
        "password": hash_password(temporary_password),
        "role": user_data.role,
        "must_change_password": True
    }

    # Link account to original record
    if user_data.role == "Teacher":
        new_user["teacher_id"] = user_data.reference_id
    else:
        new_user["student_id"] = user_data.reference_id

    users_collection.insert_one(new_user)

    return {
        "message": f"{user_data.role} account created successfully!",
        "full_name": full_name,
        "email": email,
        "role": user_data.role,
        "temporary_password": temporary_password
    }


# ==========================================
# STUDENT PROFILE
# ==========================================

@router.get("/me/student")
def get_student_profile(
    current_user: dict = Depends(get_current_user)
):

    if current_user["role"] != "Student":
        raise HTTPException(
            status_code=403,
            detail="Only students can access this profile"
        )

    user_record = users_collection.find_one({
        "email": current_user["email"]
    })

    student_id = user_record.get("student_id") if user_record else None

    if not student_id:
        raise HTTPException(
            status_code=404,
            detail="Student account details not found"
        )

    student = students_collection.find_one(
        {"student_id": student_id},
        {"_id": 0}
    )

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student record not found"
        )

    return student


# ==========================================
# STUDENT LATEST PREDICTION
# ==========================================

@router.get("/me/student/prediction")
def get_student_prediction(
    current_student: dict = Depends(require_student)
):

    student_id = current_student["student_id"]

    predictions_collection = db["predictions"]

    prediction = predictions_collection.find_one(
        {"student_id": student_id},
        {"_id": 0},
        sort=[("prediction_date", -1)]
    )

    if not prediction:
        return {
            "has_prediction": False,
            "message": "No prediction has been generated yet.",
            "prediction": None
        }

    prediction_date = prediction.get("prediction_date")

    if hasattr(prediction_date, "isoformat"):
        prediction["prediction_date"] = prediction_date.isoformat()

    return {
        "has_prediction": True,
        "prediction": prediction
    }


# ==========================================
# TEACHER PROFILE
# ==========================================

@router.get("/me/teacher")
def get_teacher_profile(
    current_user: dict = Depends(get_current_user)
):

    if current_user["role"] != "Teacher":
        raise HTTPException(
            status_code=403,
            detail="Only teachers can access this profile"
        )

    user_record = users_collection.find_one({
        "email": current_user["email"]
    })

    if not user_record or not user_record.get("teacher_id"):
        raise HTTPException(
            status_code=404,
            detail="Teacher account details not found"
        )

    teacher_id = user_record["teacher_id"]

    teacher = teachers_collection.find_one(
        {"teacher_id": teacher_id},
        {"_id": 0}
    )

    if not teacher:
        raise HTTPException(
            status_code=404,
            detail="Teacher record not found"
        )

    teacher_assignments_collection = db["teacherAssignments"]

    assignments = list(
        teacher_assignments_collection.find(
            {"teacher_id": teacher_id},
            {"_id": 0}
        )
    )

    student_filters = [
        {
            "class_name": assignment["class_name"],
            "section": assignment["section"]
        }
        for assignment in assignments
    ]

    students = []

    if student_filters:
        students = list(
            students_collection.find(
                {"$or": student_filters},
                {"_id": 0}
            )
        )

    return {
        "teacher": teacher,
        "assignments": assignments,
        "students": students
    }


# ==========================================
# STUDENT PREDICTION HISTORY
# ==========================================

@router.get("/me/student/prediction-history")
def get_student_prediction_history(
    current_student: dict = Depends(require_student)
):

    student_id = current_student["student_id"]

    predictions_collection = db["predictions"]

    predictions = list(
        predictions_collection.find(
            {"student_id": student_id},
            {"_id": 0}
        ).sort("prediction_date", -1)
    )

    for prediction in predictions:
        prediction_date = prediction.get("prediction_date")

        if hasattr(prediction_date, "isoformat"):
            prediction["prediction_date"] = prediction_date.isoformat()

    return {
        "total_predictions": len(predictions),
        "predictions": predictions
    }


# ==========================================
# CONTINUE WITH CURRENT PASSWORD
# ==========================================

@router.post("/continue-with-current-password")
def continue_with_current_password(
    current_user: dict = Depends(get_current_user)
):

    users_collection.update_one(
        {"email": current_user["email"]},
        {
            "$set": {
                "must_change_password": False
            }
        }
    )

    return {
        "message": "You can continue using your current password."
    }


# ==========================================
# ADMIN RESET TEACHER / STUDENT PASSWORD
# ==========================================

@router.post("/reset-user-password")
def reset_user_password(
    user_data: ResetUserPasswordRequest,
    current_admin: dict = Depends(require_admin)
):

    if user_data.role == "Teacher":
        query = {
            "teacher_id": user_data.reference_id,
            "role": "Teacher"
        }
        new_password = "Teacher@123"

    else:
        query = {
            "student_id": user_data.reference_id,
            "role": "Student"
        }
        new_password = "Student@123"

    user = users_collection.find_one(query)

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User account not found"
        )

    users_collection.update_one(
        query,
        {
            "$set": {
                "password": hash_password(new_password),
                "must_change_password": True
            }
        }
    )

    return {
        "message": "Password reset successfully!",
        "email": user["email"],
        "role": user_data.role,
        "temporary_password": new_password
    }
class ForgotPasswordRequest(BaseModel):
    role: Literal["Admin", "Teacher", "Student"]
    email: str
    student_id: str | None = None


class ForgotPasswordResetRequest(BaseModel):
    role: Literal["Admin", "Teacher", "Student"]
    email: str
    student_id: str | None = None
    new_password: str = Field(min_length=8)

# ==========================================
# FORGOT PASSWORD - VERIFY ACCOUNT
# ==========================================

@router.post("/forgot-password/verify")
def verify_forgot_password(data: ForgotPasswordRequest):

    email = data.email.strip().lower()

    # Admin verification
    if data.role == "Admin":

        query = {
            "email": email,
            "role": "Admin"
        }

        user = users_collection.find_one(query)

        if not user:
            raise HTTPException(
                status_code=404,
                detail="Admin account not found"
            )

    # Teacher verification
    elif data.role == "Teacher":

        record = teachers_collection.find_one({
            "email": email
        })

        if not record:
            raise HTTPException(
                status_code=404,
                detail="Teacher account details do not match"
            )

        query = {
            "email": email,
            "role": "Teacher"
        }

        user = users_collection.find_one(query)

        if not user:
            raise HTTPException(
                status_code=404,
                detail="Teacher user account not found"
            )

    # Student verification
    elif data.role == "Student":

        if not data.student_id:
            raise HTTPException(
                status_code=400,
                detail="Student ID is required"
            )

        student_id = data.student_id.strip()

        record = students_collection.find_one({
            "student_id": student_id,
            "email": email
        })

        if not record:
            raise HTTPException(
                status_code=404,
                detail="Student account details do not match"
            )

        query = {
            "email": email,
            "student_id": student_id,
            "role": "Student"
        }

        user = users_collection.find_one(query)

        if not user:
            raise HTTPException(
                status_code=404,
                detail="Student user account not found"
            )

    return {
        "verified": True,
        "message": "Account verified successfully"
    }

# ==========================================
# FORGOT PASSWORD - RESET PASSWORD
# ==========================================

@router.post("/forgot-password/reset")
def forgot_password_reset(data: ForgotPasswordResetRequest):

    email = data.email.strip().lower()

    if data.role == "Admin":
        query = {
            "email": email,
            "role": "Admin"
        }

    elif data.role == "Teacher":
        record = teachers_collection.find_one({
            "email": email
        })

        query = {
            "email": email,
            "role": "Teacher"
        }

        if not record:
            raise HTTPException(
                status_code=404,
                detail="Teacher account details do not match"
            )

    else:
        if not data.student_id:
            raise HTTPException(
                status_code=400,
                detail="Student ID is required"
            )

        student_id = data.student_id.strip()

        record = students_collection.find_one({
            "student_id": student_id,
            "email": email
        })

        query = {
            "email": email,
            "student_id": student_id,
            "role": "Student"
        }

        if not record:
            raise HTTPException(
                status_code=404,
                detail="Student account details do not match"
            )

    user = users_collection.find_one(query)

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User account not found"
        )

    users_collection.update_one(
        query,
        {
            "$set": {
                "password": hash_password(data.new_password),
                "must_change_password": False
            }
        }
    )

    return {
        "message": "Password reset successfully!"
    }

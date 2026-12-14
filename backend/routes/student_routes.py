
# # from fastapi import APIRouter, HTTPException
# # from pydantic import BaseModel, Field
# # from database import db

# # router = APIRouter(prefix="/students", tags=["Students"])

# # # MongoDB students collection
# # students_collection = db["students"]


# # # Student data structure
# # class StudentCreate(BaseModel):
# #     student_id: str
# #     full_name: str
# #     email: str
# #     class_name: str
# #     section: str
# #     study_hours: float = Field(ge=0)
# #     attendance: float = Field(ge=0, le=100)
# #     previous_marks: float = Field(ge=0, le=100)

# # class StudentUpdate(BaseModel):
# #     full_name: str | None = None
# #     email: str | None = None
# #     class_name: str | None = None
# #     section: str | None = None
# #     study_hours: float | None = Field(default=None, ge=0)
# #     attendance: float | None = Field(default=None, ge=0, le=100)
# #     previous_marks: float | None = Field(default=None, ge=0, le=100)

# # # Add a new student
# # @router.post("/")
# # def add_student(student: StudentCreate):

# #     # Check whether student ID already exists
# #     existing_student = students_collection.find_one({
# #         "student_id": student.student_id
# #     })

# #     if existing_student:
# #         raise HTTPException(
# #             status_code=400,
# #             detail="Student ID already exists"
# #         )

# #     # Insert student into MongoDB
# #     student_data = student.model_dump()

# #     result = students_collection.insert_one(student_data)

# #     return {
# #         "message": "Student added successfully!",
# #         "student_id": student.student_id,
# #         "database_id": str(result.inserted_id)
# #     }



# # # Get all students
# # @router.get("/")
# # def get_all_students():

# #     students = list(students_collection.find())

# #     # Convert MongoDB ObjectId into string
# #     for student in students:
# #         student["_id"] = str(student["_id"])

# #     return {
# #         "total_students": len(students),
# #         "students": students
# #     }

# # # Update student details
# # @router.put("/{student_id}")
# # def update_student(student_id: str, student: StudentUpdate):

# #     update_data = student.model_dump(exclude_unset=True)

# #     if not update_data:
# #         raise HTTPException(
# #             status_code=400,
# #             detail="No fields provided for update"
# #         )

# #     result = students_collection.update_one(
# #         {"student_id": student_id},
# #         {"$set": update_data}
# #     )

# #     if result.matched_count == 0:
# #         raise HTTPException(
# #             status_code=404,
# #             detail="Student not found"
# #         )

# #     return {
# #         "message": "Student updated successfully!",
# #         "student_id": student_id
# #     }


# # # Delete student
# # @router.delete("/{student_id}")
# # def delete_student(student_id: str):

# #     result = students_collection.delete_one({
# #         "student_id": student_id
# #     })

# #     if result.deleted_count == 0:
# #         raise HTTPException(
# #             status_code=404,
# #             detail="Student not found"
# #         )

# #     return {
# #         "message": "Student deleted successfully!",
# #         "student_id": student_id
# #     }



# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel
# from database import db

# router = APIRouter(prefix="/students", tags=["Students"])

# students_collection = db["students"]


# # Student profile - Admin manages these fields
# class StudentCreate(BaseModel):
#     student_id: str
#     full_name: str
#     email: str
#     class_name: str
#     section: str


# class StudentUpdate(BaseModel):
#     full_name: str | None = None
#     email: str | None = None
#     class_name: str | None = None
#     section: str | None = None


# # Add a new student
# @router.post("/")
# def add_student(student: StudentCreate):

#     existing_student = students_collection.find_one({
#         "student_id": student.student_id
#     })

#     if existing_student:
#         raise HTTPException(
#             status_code=400,
#             detail="Student ID already exists"
#         )

#     student_data = student.model_dump()

#     result = students_collection.insert_one(student_data)

#     return {
#         "message": "Student added successfully!",
#         "student_id": student.student_id,
#         "database_id": str(result.inserted_id)
#     }


# # Get all students
# @router.get("/")
# def get_all_students():

#     students = list(students_collection.find())

#     for student in students:
#         student["_id"] = str(student["_id"])

#     return {
#         "total_students": len(students),
#         "students": students
#     }


# # Update student profile
# @router.put("/{student_id}")
# def update_student(student_id: str, student: StudentUpdate):

#     update_data = student.model_dump(exclude_unset=True)

#     if not update_data:
#         raise HTTPException(
#             status_code=400,
#             detail="No fields provided for update"
#         )

#     result = students_collection.update_one(
#         {"student_id": student_id},
#         {"$set": update_data}
#     )

#     if result.matched_count == 0:
#         raise HTTPException(
#             status_code=404,
#             detail="Student not found"
#         )

#     return {
#         "message": "Student updated successfully!",
#         "student_id": student_id
#     }


# # Delete student
# @router.delete("/{student_id}")
# def delete_student(student_id: str):

#     result = students_collection.delete_one({
#         "student_id": student_id
#     })

#     if result.deleted_count == 0:
#         raise HTTPException(
#             status_code=404,
#             detail="Student not found"
#         )

#     return {
#         "message": "Student deleted successfully!",
#         "student_id": student_id
#     }


from fastapi import APIRouter, HTTPException, Depends
from routes.auth_routes import require_admin
from pydantic import BaseModel
from database import db

# Admin-only: every student endpoint requires a valid Admin token
router = APIRouter(
    prefix="/students",
    tags=["Students"],
    dependencies=[Depends(require_admin)]
)

students_collection = db["students"]


# Student profile - Admin manages these fields
class StudentCreate(BaseModel):
    student_id: str
    full_name: str
    email: str
    class_name: str
    section: str


class StudentUpdate(BaseModel):
    full_name: str | None = None
    email: str | None = None
    class_name: str | None = None
    section: str | None = None


# Add a new student
@router.post("/")
def add_student(student: StudentCreate):

    existing_student = students_collection.find_one({
        "student_id": student.student_id
    })

    if existing_student:
        raise HTTPException(
            status_code=400,
            detail="Student ID already exists"
        )

    student_data = student.model_dump()

    result = students_collection.insert_one(student_data)

    return {
        "message": "Student added successfully!",
        "student_id": student.student_id,
        "database_id": str(result.inserted_id)
    }


# Get all students
@router.get("/")
def get_all_students():

    students = list(students_collection.find())

    for student in students:
        student["_id"] = str(student["_id"])

    return {
        "total_students": len(students),
        "students": students
    }


# Update student profile
@router.put("/{student_id}")
def update_student(student_id: str, student: StudentUpdate):

    update_data = student.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No fields provided for update"
        )

    result = students_collection.update_one(
        {"student_id": student_id},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    return {
        "message": "Student updated successfully!",
        "student_id": student_id
    }


# Delete student
@router.delete("/{student_id}")
def delete_student(student_id: str):

    result = students_collection.delete_one({
        "student_id": student_id
    })

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    return {
        "message": "Student deleted successfully!",
        "student_id": student_id
    }


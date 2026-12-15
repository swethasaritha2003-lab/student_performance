# # from fastapi import APIRouter, HTTPException, Depends
# # from routes.auth_routes import require_admin
# # from pydantic import BaseModel
# # from database import db

# # # Admin-only: every student endpoint requires a valid Admin token
# # router = APIRouter(
# #     prefix="/students",
# #     tags=["Students"],
# #     dependencies=[Depends(require_admin)]
# # )

# # students_collection = db["students"]
# # users_collection = db["users"]


# # # Student profile - Admin manages these fields
# # class StudentCreate(BaseModel):
# #     student_id: str
# #     full_name: str
# #     email: str
# #     class_name: str
# #     section: str


# # class StudentUpdate(BaseModel):
# #     full_name: str | None = None
# #     email: str | None = None
# #     class_name: str | None = None
# #     section: str | None = None


# # # Add a new student
# # @router.post("/")
# # def add_student(student: StudentCreate):

# #     existing_student = students_collection.find_one({
# #         "student_id": student.student_id
# #     })

# #     if existing_student:
# #         raise HTTPException(
# #             status_code=400,
# #             detail="Student ID already exists"
# #         )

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

# #     for student in students:
# #         student["_id"] = str(student["_id"])

# #     return {
# #         "total_students": len(students),
# #         "students": students
# #     }


# # # Update student profile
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

# #     # Also remove the linked login account so the email can be reused later
# #     users_collection.delete_one({
# #         "student_id": student_id,
# #         "role": "Student"
# #     })

# #     return {
# #         "message": "Student deleted successfully!",
# #         "student_id": student_id
# #     }



# from fastapi import APIRouter, HTTPException, Depends
# from routes.auth_routes import require_admin
# from utils.auth import hash_password
# import re
# from pydantic import BaseModel
# from database import db

# # Admin-only: every student endpoint requires a valid Admin token
# router = APIRouter(
#     prefix="/students",
#     tags=["Students"],
#     dependencies=[Depends(require_admin)]
# )

# students_collection = db["students"]
# users_collection = db["users"]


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
# # ==========================================
# # BULK UPLOAD STUDENTS
# # ==========================================

# DEFAULT_STUDENT_PASSWORD = "Student@123"
# MAX_BULK_STUDENTS = 500
# EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


# class BulkStudentRow(BaseModel):
#     student_id: str = ""
#     full_name: str = ""
#     email: str = ""
#     class_name: str = ""
#     section: str = ""


# class BulkStudentUpload(BaseModel):
#     students: list[BulkStudentRow]


# @router.post("/bulk")
# def bulk_add_students(upload: BulkStudentUpload):

#     rows = upload.students

#     if not rows:
#         raise HTTPException(
#             status_code=400,
#             detail="No student records found in the file"
#         )

#     if len(rows) > MAX_BULK_STUDENTS:
#         raise HTTPException(
#             status_code=400,
#             detail=f"You can upload up to {MAX_BULK_STUDENTS} students at a time"
#         )

#     # Load existing IDs and emails once, instead of querying for every row
#     existing_ids = {
#         s["student_id"]
#         for s in students_collection.find({}, {"student_id": 1})
#         if s.get("student_id")
#     }

#     existing_emails = {
#         s["email"].strip().lower()
#         for s in students_collection.find({}, {"email": 1})
#         if s.get("email")
#     }

#     existing_emails |= {
#         u["email"].strip().lower()
#         for u in users_collection.find({}, {"email": 1})
#         if u.get("email")
#     }

#     # Every new student gets the same temporary password,
#     # so hash it only once to keep large uploads fast
#     password_hash = hash_password(DEFAULT_STUDENT_PASSWORD)

#     added = []
#     failed = []

#     for index, row in enumerate(rows):

#         # Row number as seen in the CSV file (row 1 is the header)
#         row_number = index + 2

#         student_id = row.student_id.strip()
#         full_name = row.full_name.strip()
#         email = row.email.strip().lower()
#         class_name = row.class_name.strip()
#         section = row.section.strip()

#         reason = None

#         if not (student_id and full_name and email and class_name and section):
#             reason = "All fields are required"
#         elif not EMAIL_PATTERN.match(email):
#             reason = "Invalid email address"
#         elif student_id in existing_ids:
#             reason = "Student ID already exists"
#         elif email in existing_emails:
#             reason = "Email already exists"

#         if reason:
#             failed.append({
#                 "row": row_number,
#                 "student_id": student_id,
#                 "reason": reason
#             })
#             continue

#         students_collection.insert_one({
#             "student_id": student_id,
#             "full_name": full_name,
#             "email": email,
#             "class_name": class_name,
#             "section": section
#         })

#         users_collection.insert_one({
#             "full_name": full_name,
#             "email": email,
#             "password": password_hash,
#             "role": "Student",
#             "student_id": student_id,
#             "must_change_password": True
#         })

#         # Also blocks duplicates inside the same file
#         existing_ids.add(student_id)
#         existing_emails.add(email)

#         added.append({
#             "student_id": student_id,
#             "full_name": full_name,
#             "email": email,
#             "temporary_password": DEFAULT_STUDENT_PASSWORD
#         })

#     return {
#         "total_rows": len(rows),
#         "added_count": len(added),
#         "failed_count": len(failed),
#         "added": added,
#         "failed": failed
#     }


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

#     # Also remove the linked login account so the email can be reused later
#     users_collection.delete_one({
#         "student_id": student_id,
#         "role": "Student"
#     })

#     return {
#         "message": "Student deleted successfully!",
#         "student_id": student_id
#     }



from fastapi import APIRouter, HTTPException, Depends
from routes.auth_routes import require_admin
from utils.auth import hash_password
import re
from pydantic import BaseModel
from database import db

# Admin-only: every student endpoint requires a valid Admin token
router = APIRouter(
    prefix="/students",
    tags=["Students"],
    dependencies=[Depends(require_admin)]
)

students_collection = db["students"]
users_collection = db["users"]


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
# ==========================================
# BULK UPLOAD STUDENTS
# ==========================================

DEFAULT_STUDENT_PASSWORD = "Student@123"
MAX_BULK_STUDENTS = 500
EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class BulkStudentRow(BaseModel):
    student_id: str = ""
    full_name: str = ""
    email: str = ""
    class_name: str = ""
    section: str = ""


class BulkStudentUpload(BaseModel):
    students: list[BulkStudentRow]


@router.post("/bulk")
def bulk_add_students(upload: BulkStudentUpload):

    rows = upload.students

    if not rows:
        raise HTTPException(
            status_code=400,
            detail="No student records found in the file"
        )

    if len(rows) > MAX_BULK_STUDENTS:
        raise HTTPException(
            status_code=400,
            detail=f"You can upload up to {MAX_BULK_STUDENTS} students at a time"
        )

    # Load existing IDs and emails once, instead of querying for every row
    existing_ids = {
        s["student_id"]
        for s in students_collection.find({}, {"student_id": 1})
        if s.get("student_id")
    }

    existing_emails = {
        s["email"].strip().lower()
        for s in students_collection.find({}, {"email": 1})
        if s.get("email")
    }

    existing_emails |= {
        u["email"].strip().lower()
        for u in users_collection.find({}, {"email": 1})
        if u.get("email")
    }

    # Every new student gets the same temporary password,
    # so hash it only once to keep large uploads fast
    password_hash = hash_password(DEFAULT_STUDENT_PASSWORD)

    added = []
    failed = []

    for index, row in enumerate(rows):

        # Row number as seen in the CSV file (row 1 is the header)
        row_number = index + 2

        student_id = row.student_id.strip()
        full_name = row.full_name.strip()
        email = row.email.strip().lower()
        class_name = row.class_name.strip()
        section = row.section.strip()

        reason = None

        if not (student_id and full_name and email and class_name and section):
            reason = "All fields are required"
        elif not EMAIL_PATTERN.match(email):
            reason = "Invalid email address"
        elif student_id in existing_ids:
            reason = "Student ID already exists"
        elif email in existing_emails:
            reason = "Email already exists"

        if reason:
            failed.append({
                "row": row_number,
                "student_id": student_id,
                "reason": reason
            })
            continue

        students_collection.insert_one({
            "student_id": student_id,
            "full_name": full_name,
            "email": email,
            "class_name": class_name,
            "section": section
        })

        users_collection.insert_one({
            "full_name": full_name,
            "email": email,
            "password": password_hash,
            "role": "Student",
            "student_id": student_id,
            "must_change_password": True
        })

        # Also blocks duplicates inside the same file
        existing_ids.add(student_id)
        existing_emails.add(email)

        added.append({
            "student_id": student_id,
            "full_name": full_name,
            "email": email,
            "temporary_password": DEFAULT_STUDENT_PASSWORD
        })

    return {
        "total_rows": len(rows),
        "added_count": len(added),
        "failed_count": len(failed),
        "added": added,
        "failed": failed
    }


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

    # Also remove the linked login account so the email can be reused later
    users_collection.delete_one({
        "student_id": student_id,
        "role": "Student"
    })

    return {
        "message": "Student deleted successfully!",
        "student_id": student_id
    }

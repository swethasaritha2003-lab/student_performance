# # from fastapi import APIRouter, HTTPException, Depends
# # from routes.auth_routes import require_admin
# # from pydantic import BaseModel, Field
# # from database import db

# # # Admin-only: every teacher endpoint requires a valid Admin token
# # router = APIRouter(
# #     prefix="/teachers",
# #     tags=["Teachers"],
# #     dependencies=[Depends(require_admin)]
# # )

# # # MongoDB teachers collection
# # teachers_collection = db["teachers"]


# # # Teacher data structure
# # class TeacherCreate(BaseModel):
# #     teacher_id: str
# #     full_name: str
# #     email: str
# #     phone: str
# #     department: str
# #     subject: str
# #     qualification: str


# # # Teacher update structure
# # class TeacherUpdate(BaseModel):
# #     full_name: str | None = None
# #     email: str | None = None
# #     phone: str | None = None
# #     department: str | None = None
# #     subject: str | None = None
# #     qualification: str | None = None


# # # Add a new teacher
# # @router.post("/")
# # def add_teacher(teacher: TeacherCreate):

# #     existing_teacher = teachers_collection.find_one({
# #         "teacher_id": teacher.teacher_id
# #     })

# #     if existing_teacher:
# #         raise HTTPException(
# #             status_code=400,
# #             detail="Teacher ID already exists"
# #         )

# #     teacher_data = teacher.model_dump()

# #     result = teachers_collection.insert_one(teacher_data)

# #     return {
# #         "message": "Teacher added successfully!",
# #         "teacher_id": teacher.teacher_id,
# #         "database_id": str(result.inserted_id)
# #     }


# # # Get all teachers
# # @router.get("/")
# # def get_all_teachers():

# #     teachers = list(teachers_collection.find())

# #     for teacher in teachers:
# #         teacher["_id"] = str(teacher["_id"])

# #     return {
# #         "total_teachers": len(teachers),
# #         "teachers": teachers
# #     }


# # # Update teacher details
# # @router.put("/{teacher_id}")
# # def update_teacher(teacher_id: str, teacher: TeacherUpdate):

# #     update_data = teacher.model_dump(exclude_unset=True)

# #     if not update_data:
# #         raise HTTPException(
# #             status_code=400,
# #             detail="No fields provided for update"
# #         )

# #     result = teachers_collection.update_one(
# #         {"teacher_id": teacher_id},
# #         {"$set": update_data}
# #     )

# #     if result.matched_count == 0:
# #         raise HTTPException(
# #             status_code=404,
# #             detail="Teacher not found"
# #         )

# #     return {
# #         "message": "Teacher updated successfully!",
# #         "teacher_id": teacher_id
# #     }


# # # Delete a teacher
# # @router.delete("/{teacher_id}")
# # def delete_teacher(teacher_id: str):

# #     result = teachers_collection.delete_one({
# #         "teacher_id": teacher_id
# #     })

# #     if result.deleted_count == 0:
# #         raise HTTPException(
# #             status_code=404,
# #             detail="Teacher not found"
# #         )

# #     return {
# #         "message": "Teacher deleted successfully!",
# #         "teacher_id": teacher_id
# #     }




# from fastapi import APIRouter, HTTPException, Depends
# from routes.auth_routes import require_admin
# from pydantic import BaseModel, Field
# from database import db

# # Admin-only: every teacher endpoint requires a valid Admin token
# router = APIRouter(
#     prefix="/teachers",
#     tags=["Teachers"],
#     dependencies=[Depends(require_admin)]
# )

# # MongoDB teachers collection
# teachers_collection = db["teachers"]
# users_collection = db["users"]


# # Teacher data structure
# class TeacherCreate(BaseModel):
#     teacher_id: str
#     full_name: str
#     email: str
#     phone: str
#     department: str
#     subject: str
#     qualification: str


# # Teacher update structure
# class TeacherUpdate(BaseModel):
#     full_name: str | None = None
#     email: str | None = None
#     phone: str | None = None
#     department: str | None = None
#     subject: str | None = None
#     qualification: str | None = None


# # Add a new teacher
# @router.post("/")
# def add_teacher(teacher: TeacherCreate):

#     existing_teacher = teachers_collection.find_one({
#         "teacher_id": teacher.teacher_id
#     })

#     if existing_teacher:
#         raise HTTPException(
#             status_code=400,
#             detail="Teacher ID already exists"
#         )

#     teacher_data = teacher.model_dump()

#     result = teachers_collection.insert_one(teacher_data)

#     return {
#         "message": "Teacher added successfully!",
#         "teacher_id": teacher.teacher_id,
#         "database_id": str(result.inserted_id)
#     }


# # Get all teachers
# @router.get("/")
# def get_all_teachers():

#     teachers = list(teachers_collection.find())

#     for teacher in teachers:
#         teacher["_id"] = str(teacher["_id"])

#     return {
#         "total_teachers": len(teachers),
#         "teachers": teachers
#     }


# # Update teacher details
# @router.put("/{teacher_id}")
# def update_teacher(teacher_id: str, teacher: TeacherUpdate):

#     update_data = teacher.model_dump(exclude_unset=True)

#     if not update_data:
#         raise HTTPException(
#             status_code=400,
#             detail="No fields provided for update"
#         )

#     result = teachers_collection.update_one(
#         {"teacher_id": teacher_id},
#         {"$set": update_data}
#     )

#     if result.matched_count == 0:
#         raise HTTPException(
#             status_code=404,
#             detail="Teacher not found"
#         )

#     return {
#         "message": "Teacher updated successfully!",
#         "teacher_id": teacher_id
#     }


# # Delete a teacher
# @router.delete("/{teacher_id}")
# def delete_teacher(teacher_id: str):

#     result = teachers_collection.delete_one({
#         "teacher_id": teacher_id
#     })

#     if result.deleted_count == 0:
#         raise HTTPException(
#             status_code=404,
#             detail="Teacher not found"
#         )

#     # Also remove the linked login account so the email can be reused later
#     users_collection.delete_one({
#         "teacher_id": teacher_id,
#         "role": "Teacher"
#     })

#     return {
#         "message": "Teacher deleted successfully!",
#         "teacher_id": teacher_id
#     }



from fastapi import APIRouter, HTTPException, Depends
from routes.auth_routes import require_admin
from utils.auth import hash_password
import re
from pydantic import BaseModel, Field
from database import db

# Admin-only: every teacher endpoint requires a valid Admin token
router = APIRouter(
    prefix="/teachers",
    tags=["Teachers"],
    dependencies=[Depends(require_admin)]
)

# MongoDB teachers collection
teachers_collection = db["teachers"]
users_collection = db["users"]


# Teacher data structure
class TeacherCreate(BaseModel):
    teacher_id: str
    full_name: str
    email: str
    phone: str
    department: str
    subject: str
    qualification: str


# Teacher update structure
class TeacherUpdate(BaseModel):
    full_name: str | None = None
    email: str | None = None
    phone: str | None = None
    department: str | None = None
    subject: str | None = None
    qualification: str | None = None


# Add a new teacher
@router.post("/")
def add_teacher(teacher: TeacherCreate):

    existing_teacher = teachers_collection.find_one({
        "teacher_id": teacher.teacher_id
    })

    if existing_teacher:
        raise HTTPException(
            status_code=400,
            detail="Teacher ID already exists"
        )

    teacher_data = teacher.model_dump()

    result = teachers_collection.insert_one(teacher_data)

    return {
        "message": "Teacher added successfully!",
        "teacher_id": teacher.teacher_id,
        "database_id": str(result.inserted_id)
    }


# Get all teachers
# ==========================================
# BULK UPLOAD TEACHERS
# ==========================================

DEFAULT_TEACHER_PASSWORD = "Teacher@123"
MAX_BULK_TEACHERS = 500
EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class BulkTeacherRow(BaseModel):
    teacher_id: str = ""
    full_name: str = ""
    email: str = ""
    phone: str = ""
    department: str = ""
    subject: str = ""
    qualification: str = ""


class BulkTeacherUpload(BaseModel):
    teachers: list[BulkTeacherRow]


@router.post("/bulk")
def bulk_add_teachers(upload: BulkTeacherUpload):

    rows = upload.teachers

    if not rows:
        raise HTTPException(
            status_code=400,
            detail="No teacher records found in the file"
        )

    if len(rows) > MAX_BULK_TEACHERS:
        raise HTTPException(
            status_code=400,
            detail=f"You can upload up to {MAX_BULK_TEACHERS} teachers at a time"
        )

    # Load existing IDs and emails once, instead of querying for every row
    existing_ids = {
        t["teacher_id"]
        for t in teachers_collection.find({}, {"teacher_id": 1})
        if t.get("teacher_id")
    }

    existing_emails = {
        t["email"].strip().lower()
        for t in teachers_collection.find({}, {"email": 1})
        if t.get("email")
    }

    existing_emails |= {
        u["email"].strip().lower()
        for u in users_collection.find({}, {"email": 1})
        if u.get("email")
    }

    # Every new teacher gets the same temporary password,
    # so hash it only once to keep large uploads fast
    password_hash = hash_password(DEFAULT_TEACHER_PASSWORD)

    added = []
    failed = []

    for index, row in enumerate(rows):

        # Row number as seen in the file (row 1 is the header)
        row_number = index + 2

        teacher_id = row.teacher_id.strip()
        full_name = row.full_name.strip()
        email = row.email.strip().lower()
        phone = row.phone.strip()
        department = row.department.strip()
        subject = row.subject.strip()
        qualification = row.qualification.strip()

        reason = None

        if not (
            teacher_id and full_name and email and phone
            and department and subject and qualification
        ):
            reason = "All fields are required"
        elif not EMAIL_PATTERN.match(email):
            reason = "Invalid email address"
        elif teacher_id in existing_ids:
            reason = "Teacher ID already exists"
        elif email in existing_emails:
            reason = "Email already exists"

        if reason:
            failed.append({
                "row": row_number,
                "teacher_id": teacher_id,
                "reason": reason
            })
            continue

        teachers_collection.insert_one({
            "teacher_id": teacher_id,
            "full_name": full_name,
            "email": email,
            "phone": phone,
            "department": department,
            "subject": subject,
            "qualification": qualification
        })

        users_collection.insert_one({
            "full_name": full_name,
            "email": email,
            "password": password_hash,
            "role": "Teacher",
            "teacher_id": teacher_id,
            "must_change_password": True
        })

        # Also blocks duplicates inside the same file
        existing_ids.add(teacher_id)
        existing_emails.add(email)

        added.append({
            "teacher_id": teacher_id,
            "full_name": full_name,
            "email": email,
            "temporary_password": DEFAULT_TEACHER_PASSWORD
        })

    return {
        "total_rows": len(rows),
        "added_count": len(added),
        "failed_count": len(failed),
        "added": added,
        "failed": failed
    }


@router.get("/")
def get_all_teachers():

    teachers = list(teachers_collection.find())

    for teacher in teachers:
        teacher["_id"] = str(teacher["_id"])

    return {
        "total_teachers": len(teachers),
        "teachers": teachers
    }


# Update teacher details
@router.put("/{teacher_id}")
def update_teacher(teacher_id: str, teacher: TeacherUpdate):

    update_data = teacher.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No fields provided for update"
        )

    result = teachers_collection.update_one(
        {"teacher_id": teacher_id},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Teacher not found"
        )

    return {
        "message": "Teacher updated successfully!",
        "teacher_id": teacher_id
    }


# Delete a teacher
@router.delete("/{teacher_id}")
def delete_teacher(teacher_id: str):

    result = teachers_collection.delete_one({
        "teacher_id": teacher_id
    })

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Teacher not found"
        )

    # Also remove the linked login account so the email can be reused later
    users_collection.delete_one({
        "teacher_id": teacher_id,
        "role": "Teacher"
    })

    return {
        "message": "Teacher deleted successfully!",
        "teacher_id": teacher_id
    }
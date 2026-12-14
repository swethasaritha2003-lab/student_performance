
# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel, Field
# from database import db

# router = APIRouter(prefix="/teachers", tags=["Teachers"])

# # MongoDB teachers collection
# teachers_collection = db["teachers"]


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

#     return {
#         "message": "Teacher deleted successfully!",
#         "teacher_id": teacher_id
#     }



from fastapi import APIRouter, HTTPException, Depends
from routes.auth_routes import require_admin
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

    return {
        "message": "Teacher deleted successfully!",
        "teacher_id": teacher_id
    }

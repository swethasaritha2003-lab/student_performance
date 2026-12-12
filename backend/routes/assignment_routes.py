
# from fastapi import APIRouter, HTTPException, Depends
# from pydantic import BaseModel, Field
# from database import db
# from bson import ObjectId
# from bson.errors import InvalidId
# from routes.auth_routes import require_admin

# router = APIRouter(
#     prefix="/assignments",
#     tags=["Teacher Assignments"]
# )

# # MongoDB collections
# assignments_collection = db["teacherAssignments"]
# teachers_collection = db["teachers"]
# classes_collection = db["classes"]


# # Assignment creation model
# class AssignmentCreate(BaseModel):
#     teacher_id: str
#     class_name: str
#     section: str
#     subject: str


# # Assignment update model
# class AssignmentUpdate(BaseModel):
#     teacher_id: str | None = None
#     class_name: str | None = None
#     section: str | None = None
#     subject: str | None = None


# # Validate teacher, class and section
# def validate_assignment(data):

#     teacher = teachers_collection.find_one({
#         "teacher_id": data["teacher_id"]
#     })

#     if not teacher:
#         raise HTTPException(
#             status_code=404,
#             detail="Teacher not found"
#         )

#     class_item = classes_collection.find_one({
#         "class_name": data["class_name"]
#     })

#     if not class_item:
#         raise HTTPException(
#             status_code=404,
#             detail="Class not found"
#         )

#     if data["section"] not in class_item.get("sections", []):
#         raise HTTPException(
#             status_code=400,
#             detail="Section does not exist in this class"
#         )


# # Add teacher assignment
# @router.post("/")
# def add_assignment(assignment_data: AssignmentCreate):

#     assignment = assignment_data.model_dump()

#     validate_assignment(assignment)

#     existing = assignments_collection.find_one(assignment)

#     if existing:
#         raise HTTPException(
#             status_code=400,
#             detail="This teacher assignment already exists"
#         )

#     result = assignments_collection.insert_one(assignment)

#     return {
#         "message": "Teacher assigned successfully!",
#         "assignment_id": str(result.inserted_id)
#     }


# # Get all assignments
# @router.get("/")
# def get_all_assignments():

#     assignments = list(assignments_collection.find())

#     for item in assignments:
#         item["_id"] = str(item["_id"])

#     return {
#         "total_assignments": len(assignments),
#         "assignments": assignments
#     }


# # Update assignment
# @router.put("/{assignment_id}")
# def update_assignment(
#     assignment_id: str,
#     assignment_data: AssignmentUpdate
# ):

#     try:
#         object_id = ObjectId(assignment_id)
#     except (InvalidId, TypeError):
#         raise HTTPException(
#             status_code=400,
#             detail="Invalid assignment ID"
#         )

#     update_data = assignment_data.model_dump(exclude_unset=True)

#     if not update_data:
#         raise HTTPException(
#             status_code=400,
#             detail="No fields provided for update"
#         )

#     existing_assignment = assignments_collection.find_one({
#         "_id": object_id
#     })

#     if not existing_assignment:
#         raise HTTPException(
#             status_code=404,
#             detail="Assignment not found"
#         )

#     updated_assignment = {
#         **existing_assignment,
#         **update_data
#     }

#     validate_assignment({
#         "teacher_id": updated_assignment["teacher_id"],
#         "class_name": updated_assignment["class_name"],
#         "section": updated_assignment["section"]
#     })

#     duplicate = assignments_collection.find_one({
#         "_id": {"$ne": object_id},
#         "teacher_id": updated_assignment["teacher_id"],
#         "class_name": updated_assignment["class_name"],
#         "section": updated_assignment["section"],
#         "subject": updated_assignment["subject"]
#     })

#     if duplicate:
#         raise HTTPException(
#             status_code=400,
#             detail="This teacher assignment already exists"
#         )

#     assignments_collection.update_one(
#         {"_id": object_id},
#         {"$set": update_data}
#     )

#     return {
#         "message": "Teacher assignment updated successfully!"
#     }


# # Delete assignment
# @router.delete("/{assignment_id}")
# def delete_assignment(assignment_id: str):

#     try:
#         object_id = ObjectId(assignment_id)
#     except (InvalidId, TypeError):
#         raise HTTPException(
#             status_code=400,
#             detail="Invalid assignment ID"
#         )

#     result = assignments_collection.delete_one({
#         "_id": object_id
#     })

#     if result.deleted_count == 0:
#         raise HTTPException(
#             status_code=404,
#             detail="Assignment not found"
#         )

#     return {
#         "message": "Teacher assignment deleted successfully!"
#     }




from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from database import db
from bson import ObjectId
from bson.errors import InvalidId
from routes.auth_routes import require_admin

router = APIRouter(
    prefix="/assignments",
    tags=["Teacher Assignments"]
)

# MongoDB collections
assignments_collection = db["teacherAssignments"]
teachers_collection = db["teachers"]
classes_collection = db["classes"]


# Assignment creation model
class AssignmentCreate(BaseModel):
    teacher_id: str
    class_name: str
    section: str
    subject: str


# Assignment update model
class AssignmentUpdate(BaseModel):
    teacher_id: str | None = None
    class_name: str | None = None
    section: str | None = None
    subject: str | None = None


# Validate teacher, class and section
def validate_assignment(data):

    teacher = teachers_collection.find_one({
        "teacher_id": data["teacher_id"]
    })

    if not teacher:
        raise HTTPException(
            status_code=404,
            detail="Teacher not found"
        )

    class_item = classes_collection.find_one({
        "class_name": data["class_name"]
    })

    if not class_item:
        raise HTTPException(
            status_code=404,
            detail="Class not found"
        )

    if data["section"] not in class_item.get("sections", []):
        raise HTTPException(
            status_code=400,
            detail="Section does not exist in this class"
        )


# Add teacher assignment (Admin only)
@router.post("/")
def add_assignment(
    assignment_data: AssignmentCreate,
    current_admin: dict = Depends(require_admin)
):

    assignment = assignment_data.model_dump()

    validate_assignment(assignment)

    existing = assignments_collection.find_one(assignment)

    if existing:
        raise HTTPException(
            status_code=400,
            detail="This teacher assignment already exists"
        )

    result = assignments_collection.insert_one(assignment)

    return {
        "message": "Teacher assigned successfully!",
        "assignment_id": str(result.inserted_id)
    }


# Get all assignments (Admin only)
@router.get("/")
def get_all_assignments(
    current_admin: dict = Depends(require_admin)
):

    assignments = list(assignments_collection.find())

    for item in assignments:
        item["_id"] = str(item["_id"])

    return {
        "total_assignments": len(assignments),
        "assignments": assignments
    }


# Update assignment (Admin only)
@router.put("/{assignment_id}")
def update_assignment(
    assignment_id: str,
    assignment_data: AssignmentUpdate,
    current_admin: dict = Depends(require_admin)
):

    try:
        object_id = ObjectId(assignment_id)

    except (InvalidId, TypeError):
        raise HTTPException(
            status_code=400,
            detail="Invalid assignment ID"
        )

    update_data = assignment_data.model_dump(
        exclude_unset=True
    )

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No fields provided for update"
        )

    existing_assignment = assignments_collection.find_one({
        "_id": object_id
    })

    if not existing_assignment:
        raise HTTPException(
            status_code=404,
            detail="Assignment not found"
        )

    updated_assignment = {
        **existing_assignment,
        **update_data
    }

    validate_assignment({
        "teacher_id": updated_assignment["teacher_id"],
        "class_name": updated_assignment["class_name"],
        "section": updated_assignment["section"]
    })

    duplicate = assignments_collection.find_one({
        "_id": {"$ne": object_id},
        "teacher_id": updated_assignment["teacher_id"],
        "class_name": updated_assignment["class_name"],
        "section": updated_assignment["section"],
        "subject": updated_assignment["subject"]
    })

    if duplicate:
        raise HTTPException(
            status_code=400,
            detail="This teacher assignment already exists"
        )

    assignments_collection.update_one(
        {"_id": object_id},
        {"$set": update_data}
    )

    return {
        "message": "Teacher assignment updated successfully!"
    }


# Delete assignment (Admin only)
@router.delete("/{assignment_id}")
def delete_assignment(
    assignment_id: str,
    current_admin: dict = Depends(require_admin)
):

    try:
        object_id = ObjectId(assignment_id)

    except (InvalidId, TypeError):
        raise HTTPException(
            status_code=400,
            detail="Invalid assignment ID"
        )

    result = assignments_collection.delete_one({
        "_id": object_id
    })

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Assignment not found"
        )

    return {
        "message": "Teacher assignment deleted successfully!"
    }

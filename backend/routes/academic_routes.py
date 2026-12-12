
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, Field
from database import db
from routes.auth_routes import require_teacher

router = APIRouter(
    prefix="/academic",
    tags=["Teacher Academic Details"]
)

students_collection = db["students"]
assignments_collection = db["teacherAssignments"]


# Academic details request model
class AcademicDetailsUpdate(BaseModel):
    study_hours: float = Field(ge=0)
    attendance: float = Field(ge=0, le=100)
    previous_marks: float = Field(ge=0, le=100)


# Update student academic details (Assigned Teacher only)
@router.put("/students/{student_id}")
def update_student_academic_details(
    student_id: str,
    academic_data: AcademicDetailsUpdate,
    current_teacher: dict = Depends(require_teacher)
):

    # Find student
    student = students_collection.find_one({
        "student_id": student_id
    })

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    # Verify teacher assignment
    assignment = assignments_collection.find_one({
        "teacher_id": current_teacher["teacher_id"],
        "class_name": student["class_name"],
        "section": student["section"]
    })

    if not assignment:
        raise HTTPException(
            status_code=403,
            detail="You are not assigned to this student's class"
        )

    # Update only academic fields
    update_data = academic_data.model_dump()

    students_collection.update_one(
        {"student_id": student_id},
        {"$set": update_data}
    )

    return {
        "message": "Student academic details updated successfully!",
        "student_id": student_id,
        "academic_details": update_data
    }

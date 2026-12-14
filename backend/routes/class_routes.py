
# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel, Field
# from database import db

# router = APIRouter(prefix="/classes", tags=["Classes"])

# # MongoDB classes collection
# classes_collection = db["classes"]


# # Class creation model
# class ClassCreate(BaseModel):
#     class_name: str
#     sections: list[str] = Field(min_length=1)


# # Class update model
# class ClassUpdate(BaseModel):
#     class_name: str | None = None
#     sections: list[str] | None = Field(default=None, min_length=1)


# # Add a new class
# @router.post("/")
# def add_class(class_data: ClassCreate):

#     existing_class = classes_collection.find_one({
#         "class_name": class_data.class_name
#     })

#     if existing_class:
#         raise HTTPException(
#             status_code=400,
#             detail="Class already exists"
#         )

#     class_record = class_data.model_dump()

#     result = classes_collection.insert_one(class_record)

#     return {
#         "message": "Class added successfully!",
#         "class_name": class_data.class_name,
#         "database_id": str(result.inserted_id)
#     }


# # Get all classes
# @router.get("/")
# def get_all_classes():

#     classes = list(classes_collection.find())

#     for class_item in classes:
#         class_item["_id"] = str(class_item["_id"])

#     return {
#         "total_classes": len(classes),
#         "classes": classes
#     }


# # Update class details

# # Update class details
# @router.put("/{class_name}")
# def update_class(class_name: str, class_data: ClassUpdate):

#     update_data = class_data.model_dump(exclude_unset=True)

#     if not update_data:
#         raise HTTPException(
#             status_code=400,
#             detail="No fields provided for update"
#         )

#     # Check duplicate class name
#     if "class_name" in update_data:

#         existing_class = classes_collection.find_one({
#             "class_name": update_data["class_name"]
#         })

#         if existing_class and update_data["class_name"] != class_name:
#             raise HTTPException(
#                 status_code=400,
#                 detail="Another class with this name already exists"
#             )

#     # Update class in MongoDB
#     result = classes_collection.update_one(
#         {"class_name": class_name},
#         {"$set": update_data}
#     )

#     if result.matched_count == 0:
#         raise HTTPException(
#             status_code=404,
#             detail="Class not found"
#         )

#     return {
#         "message": "Class updated successfully!",
#         "class_name": update_data.get("class_name", class_name)
#     }



# # Delete class
# @router.delete("/{class_name}")
# def delete_class(class_name: str):

#     result = classes_collection.delete_one({
#         "class_name": class_name
#     })

#     if result.deleted_count == 0:
#         raise HTTPException(
#             status_code=404,
#             detail="Class not found"
#         )

#     return {
#         "message": "Class deleted successfully!",
#         "class_name": class_name
#     }


from fastapi import APIRouter, HTTPException, Depends
from routes.auth_routes import require_admin
from pydantic import BaseModel, Field
from database import db

# Admin-only: every class endpoint requires a valid Admin token
router = APIRouter(
    prefix="/classes",
    tags=["Classes"],
    dependencies=[Depends(require_admin)]
)

# MongoDB classes collection
classes_collection = db["classes"]


# Class creation model
class ClassCreate(BaseModel):
    class_name: str
    sections: list[str] = Field(min_length=1)


# Class update model
class ClassUpdate(BaseModel):
    class_name: str | None = None
    sections: list[str] | None = Field(default=None, min_length=1)


# Add a new class
@router.post("/")
def add_class(class_data: ClassCreate):

    existing_class = classes_collection.find_one({
        "class_name": class_data.class_name
    })

    if existing_class:
        raise HTTPException(
            status_code=400,
            detail="Class already exists"
        )

    class_record = class_data.model_dump()

    result = classes_collection.insert_one(class_record)

    return {
        "message": "Class added successfully!",
        "class_name": class_data.class_name,
        "database_id": str(result.inserted_id)
    }


# Get all classes
@router.get("/")
def get_all_classes():

    classes = list(classes_collection.find())

    for class_item in classes:
        class_item["_id"] = str(class_item["_id"])

    return {
        "total_classes": len(classes),
        "classes": classes
    }


# Update class details

# Update class details
@router.put("/{class_name}")
def update_class(class_name: str, class_data: ClassUpdate):

    update_data = class_data.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No fields provided for update"
        )

    # Check duplicate class name
    if "class_name" in update_data:

        existing_class = classes_collection.find_one({
            "class_name": update_data["class_name"]
        })

        if existing_class and update_data["class_name"] != class_name:
            raise HTTPException(
                status_code=400,
                detail="Another class with this name already exists"
            )

    # Update class in MongoDB
    result = classes_collection.update_one(
        {"class_name": class_name},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Class not found"
        )

    return {
        "message": "Class updated successfully!",
        "class_name": update_data.get("class_name", class_name)
    }



# Delete class
@router.delete("/{class_name}")
def delete_class(class_name: str):

    result = classes_collection.delete_one({
        "class_name": class_name
    })

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Class not found"
        )

    return {
        "message": "Class deleted successfully!",
        "class_name": class_name
    }

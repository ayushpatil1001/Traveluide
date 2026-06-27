from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_resources():
    return {"message": "Resources route working"}

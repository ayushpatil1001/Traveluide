from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_series():
    return {"message": "Series route working"}

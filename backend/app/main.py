from fastapi import FastAPI
from app.routers import users, jobs, resources, series

app = FastAPI(title="Student Job & Learning Platform")

app.include_router(users.router, prefix="/users", tags=["Users"])
app.include_router(jobs.router, prefix="/jobs", tags=["Jobs"])
app.include_router(resources.router, prefix="/resources", tags=["Resources"])
app.include_router(series.router, prefix="/series", tags=["Series"])

@app.get("/")
def root():
    return {"message": "Student Job & Learning Platform API"}

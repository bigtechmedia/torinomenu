from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, HTTPException, Request, UploadFile, File, Depends
from fastapi.staticfiles import StaticFiles
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
import bcrypt
import jwt
from datetime import datetime, timezone, timedelta
from typing import List

# ═══════════════════════════════════════════════════
# SETUP
# ═══════════════════════════════════════════════════

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]
JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALGORITHM = "HS256"
UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ═══════════════════════════════════════════════════
# AUTH HELPERS
# ═══════════════════════════════════════════════════

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")

def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))

def create_access_token(user_id: str, email: str) -> str:
    payload = {"sub": user_id, "email": email, "exp": datetime.now(timezone.utc) + timedelta(hours=24), "type": "access"}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_admin(request: Request) -> dict:
    auth_header = request.headers.get("Authorization", "")
    token = auth_header[7:] if auth_header.startswith("Bearer ") else None
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"email": payload["email"]})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return {"email": user["email"], "name": user.get("name", "Admin")}
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

# ═══════════════════════════════════════════════════
# AUTH ENDPOINTS
# ═══════════════════════════════════════════════════

@api_router.post("/auth/login")
async def login(data: dict):
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    if not email or not password:
        raise HTTPException(status_code=400, detail="Email and password required")
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(str(user["_id"]), user["email"])
    return {"token": token, "email": user["email"], "name": user.get("name", "Admin")}

@api_router.get("/auth/me")
async def auth_me(admin: dict = Depends(get_current_admin)):
    return admin

# ═══════════════════════════════════════════════════
# PUBLIC ENDPOINTS
# ═══════════════════════════════════════════════════

@api_router.get("/")
async def root():
    return {"message": "Torino Social API"}

@api_router.get("/menu")
async def get_public_menu():
    items = await db.menu_items.find({"visible": True}, {"_id": 0}).sort("order", 1).to_list(1000)
    return items

@api_router.get("/categories")
async def get_categories():
    return await db.categories.find({}, {"_id": 0}).sort("order", 1).to_list(100)

@api_router.get("/settings")
async def get_settings():
    settings = await db.site_settings.find_one({}, {"_id": 0})
    if not settings:
        return {"logo_text": "TORINO", "logo_subtitle": "Social", "tagline": "Eat Fresh \u2022 Sip Better \u2022 Stay Social",
                "hero_description": "More than just a caf\u00e9 \u2014 a space for mindful indulgence.", "footer_address": "Khanpur, Vadodara, Gujarat 391101, India"}
    return settings

# ═══════════════════════════════════════════════════
# ADMIN ENDPOINTS (protected)
# ═══════════════════════════════════════════════════

@api_router.get("/admin/db-status")
async def db_status():
    return {"items": await db.menu_items.count_documents({}), "categories": await db.categories.count_documents({}), "settings": await db.site_settings.count_documents({})}

@api_router.post("/admin/seed")
async def seed_database(data: dict, admin: dict = Depends(get_current_admin)):
    result = {"seeded": []}
    if "items" in data and data["items"]:
        if await db.menu_items.count_documents({}) == 0:
            for i, item in enumerate(data["items"]):
                item.setdefault("order", i)
            await db.menu_items.insert_many(data["items"])
            result["seeded"].append(f"items ({len(data['items'])})")
    if "categories" in data and data["categories"]:
        if await db.categories.count_documents({}) == 0:
            await db.categories.insert_many(data["categories"])
            result["seeded"].append(f"categories ({len(data['categories'])})")
    if "settings" in data and data["settings"]:
        if await db.site_settings.count_documents({}) == 0:
            await db.site_settings.insert_one(data["settings"])
            result["seeded"].append("settings")
    return result

# ─── Menu Items CRUD ───

@api_router.get("/admin/menu")
async def get_admin_menu(admin: dict = Depends(get_current_admin)):
    return await db.menu_items.find({}, {"_id": 0}).sort("order", 1).to_list(1000)

@api_router.post("/admin/menu")
async def create_menu_item(item: dict, admin: dict = Depends(get_current_admin)):
    if not item.get("id"):
        item["id"] = "new-" + str(uuid.uuid4())[:6]
    item.setdefault("visible", True)
    item.setdefault("order", 999)
    item.setdefault("dietaryTags", [])
    item.setdefault("ingredients", [])
    item.setdefault("calories", 0)
    item.setdefault("healthAdvantages", "")
    item.setdefault("image_url", "")
    await db.menu_items.insert_one(item)
    return await db.menu_items.find_one({"id": item["id"]}, {"_id": 0})

@api_router.put("/admin/menu/reorder")
async def reorder_items(data: dict, admin: dict = Depends(get_current_admin)):
    item_ids = data.get("item_ids", [])
    for i, item_id in enumerate(item_ids):
        await db.menu_items.update_one({"id": item_id}, {"$set": {"order": i}})
    return {"success": True, "count": len(item_ids)}

# ─── Bulk Visibility ───

@api_router.patch("/admin/menu/bulk-visibility")
async def bulk_visibility(data: dict, admin: dict = Depends(get_current_admin)):
    item_ids = data.get("item_ids", [])
    visible = data.get("visible", True)
    if not item_ids:
        raise HTTPException(status_code=400, detail="No items provided")
    result = await db.menu_items.update_many(
        {"id": {"$in": item_ids}},
        {"$set": {"visible": visible}}
    )
    return {"success": True, "modified": result.modified_count, "visible": visible}

# ─── CSV Import ───

@api_router.post("/admin/menu/import-csv")
async def import_csv(data: dict, admin: dict = Depends(get_current_admin)):
    rows = data.get("items", [])
    if not rows:
        raise HTTPException(status_code=400, detail="No items provided")
    created = 0
    updated = 0
    for row in rows:
        row.pop("_id", None)
        row.setdefault("visible", True)
        row.setdefault("order", 999)
        row.setdefault("dietaryTags", [])
        row.setdefault("ingredients", [])
        row.setdefault("calories", 0)
        row.setdefault("healthAdvantages", "")
        row.setdefault("image_url", "")
        if isinstance(row.get("price"), str):
            try:
                row["price"] = int(row["price"])
            except ValueError:
                row["price"] = 0
        if isinstance(row.get("calories"), str):
            try:
                row["calories"] = int(row["calories"])
            except ValueError:
                row["calories"] = 0
        if isinstance(row.get("visible"), str):
            row["visible"] = row["visible"].lower() in ("true", "1", "yes")
        item_id = row.get("id")
        if item_id:
            existing = await db.menu_items.find_one({"id": item_id})
            if existing:
                row.pop("id", None)
                await db.menu_items.update_one({"id": item_id}, {"$set": row})
                updated += 1
                continue
        if not item_id:
            row["id"] = "imp-" + str(uuid.uuid4())[:6]
        await db.menu_items.insert_one(row)
        created += 1
    return {"success": True, "created": created, "updated": updated, "total": len(rows)}

@api_router.put("/admin/menu/{item_id}")
async def update_menu_item(item_id: str, updates: dict, admin: dict = Depends(get_current_admin)):
    updates.pop("_id", None)
    updates.pop("id", None)
    result = await db.menu_items.update_one({"id": item_id}, {"$set": updates})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return await db.menu_items.find_one({"id": item_id}, {"_id": 0})

@api_router.delete("/admin/menu/{item_id}")
async def delete_menu_item(item_id: str, admin: dict = Depends(get_current_admin)):
    result = await db.menu_items.delete_one({"id": item_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"success": True, "id": item_id}

@api_router.patch("/admin/menu/{item_id}/visibility")
async def toggle_visibility(item_id: str, admin: dict = Depends(get_current_admin)):
    doc = await db.menu_items.find_one({"id": item_id})
    if not doc:
        raise HTTPException(status_code=404, detail="Item not found")
    new_vis = not doc.get("visible", True)
    await db.menu_items.update_one({"id": item_id}, {"$set": {"visible": new_vis}})
    return {"id": item_id, "visible": new_vis}

# ─── Image Upload ───

@api_router.post("/admin/upload")
async def upload_image(file: UploadFile = File(...), admin: dict = Depends(get_current_admin)):
    ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else "jpg"
    if ext not in ("jpg", "jpeg", "png", "webp", "gif"):
        raise HTTPException(status_code=400, detail="Only jpg, png, webp, gif allowed")
    filename = f"{uuid.uuid4().hex[:12]}.{ext}"
    filepath = UPLOAD_DIR / filename
    content = await file.read()
    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large (max 5MB)")
    with open(filepath, "wb") as f:
        f.write(content)
    return {"url": f"/api/uploads/{filename}", "filename": filename}

# ─── Settings ───

@api_router.put("/admin/settings")
async def update_settings(settings: dict, admin: dict = Depends(get_current_admin)):
    settings.pop("_id", None)
    await db.site_settings.update_one({}, {"$set": settings}, upsert=True)
    return await db.site_settings.find_one({}, {"_id": 0})

# ─── Categories ───

@api_router.put("/admin/categories/{cat_id}")
async def update_category(cat_id: str, updates: dict, admin: dict = Depends(get_current_admin)):
    updates.pop("_id", None)
    updates.pop("id", None)
    result = await db.categories.update_one({"id": cat_id}, {"$set": updates})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Category not found")
    return await db.categories.find_one({"id": cat_id}, {"_id": 0})

# ═══════════════════════════════════════════════════
# APP SETUP
# ═══════════════════════════════════════════════════

app.include_router(api_router)

# Serve uploaded images
app.mount("/api/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Startup: Seed admin user ───
@app.on_event("startup")
async def startup_seed():
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@torino.com").lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "torino2025")
    existing = await db.users.find_one({"email": admin_email})
    if not existing:
        await db.users.insert_one({"email": admin_email, "password_hash": hash_password(admin_password), "name": "Admin", "role": "admin", "created_at": datetime.now(timezone.utc).isoformat()})
        logger.info(f"Admin user seeded: {admin_email}")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})
        logger.info("Admin password updated")
    await db.users.create_index("email", unique=True)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

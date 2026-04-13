from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ═══════════════════════════════════════════════════
# PUBLIC ENDPOINTS
# ═══════════════════════════════════════════════════

@api_router.get("/")
async def root():
    return {"message": "Torino Social API"}

@api_router.get("/menu")
async def get_public_menu():
    items = await db.menu_items.find({"visible": True}, {"_id": 0}).to_list(1000)
    return items

@api_router.get("/categories")
async def get_categories():
    cats = await db.categories.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return cats

@api_router.get("/settings")
async def get_settings():
    settings = await db.site_settings.find_one({}, {"_id": 0})
    if not settings:
        return {
            "logo_text": "TORINO",
            "logo_subtitle": "Social",
            "tagline": "Eat Fresh \u2022 Sip Better \u2022 Stay Social",
            "hero_description": "More than just a caf\u00e9 \u2014 a space for mindful indulgence, balanced taste, wellness, and experience. A curated experience for every mood.",
            "footer_address": "Khanpur, Vadodara, Gujarat 391101, India"
        }
    return settings

# ═══════════════════════════════════════════════════
# ADMIN ENDPOINTS
# ═══════════════════════════════════════════════════

@api_router.get("/admin/db-status")
async def db_status():
    items_count = await db.menu_items.count_documents({})
    cats_count = await db.categories.count_documents({})
    settings_count = await db.site_settings.count_documents({})
    return {"items": items_count, "categories": cats_count, "settings": settings_count}

@api_router.post("/admin/seed")
async def seed_database(data: dict):
    result = {"seeded": []}
    if "items" in data and data["items"]:
        existing = await db.menu_items.count_documents({})
        if existing == 0:
            await db.menu_items.insert_many(data["items"])
            result["seeded"].append(f"items ({len(data['items'])})")
    if "categories" in data and data["categories"]:
        existing = await db.categories.count_documents({})
        if existing == 0:
            await db.categories.insert_many(data["categories"])
            result["seeded"].append(f"categories ({len(data['categories'])})")
    if "settings" in data and data["settings"]:
        existing = await db.site_settings.count_documents({})
        if existing == 0:
            await db.site_settings.insert_one(data["settings"])
            result["seeded"].append("settings")
    return result

# ─── Menu Items CRUD ───

@api_router.get("/admin/menu")
async def get_admin_menu():
    items = await db.menu_items.find({}, {"_id": 0}).to_list(1000)
    return items

@api_router.post("/admin/menu")
async def create_menu_item(item: dict):
    if not item.get("id"):
        item["id"] = "new-" + str(uuid.uuid4())[:6]
    item.setdefault("visible", True)
    item.setdefault("order", 0)
    item.setdefault("dietaryTags", [])
    item.setdefault("ingredients", [])
    item.setdefault("calories", 0)
    item.setdefault("healthAdvantages", "")
    await db.menu_items.insert_one(item)
    doc = await db.menu_items.find_one({"id": item["id"]}, {"_id": 0})
    return doc

@api_router.put("/admin/menu/{item_id}")
async def update_menu_item(item_id: str, updates: dict):
    updates.pop("_id", None)
    updates.pop("id", None)
    result = await db.menu_items.update_one({"id": item_id}, {"$set": updates})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    doc = await db.menu_items.find_one({"id": item_id}, {"_id": 0})
    return doc

@api_router.delete("/admin/menu/{item_id}")
async def delete_menu_item(item_id: str):
    result = await db.menu_items.delete_one({"id": item_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"success": True, "id": item_id}

@api_router.patch("/admin/menu/{item_id}/visibility")
async def toggle_visibility(item_id: str):
    doc = await db.menu_items.find_one({"id": item_id})
    if not doc:
        raise HTTPException(status_code=404, detail="Item not found")
    new_vis = not doc.get("visible", True)
    await db.menu_items.update_one({"id": item_id}, {"$set": {"visible": new_vis}})
    return {"id": item_id, "visible": new_vis}

# ─── Settings ───

@api_router.put("/admin/settings")
async def update_settings(settings: dict):
    settings.pop("_id", None)
    await db.site_settings.update_one({}, {"$set": settings}, upsert=True)
    doc = await db.site_settings.find_one({}, {"_id": 0})
    return doc

# ─── Categories ───

@api_router.put("/admin/categories/{cat_id}")
async def update_category(cat_id: str, updates: dict):
    updates.pop("_id", None)
    updates.pop("id", None)
    result = await db.categories.update_one({"id": cat_id}, {"$set": updates})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Category not found")
    doc = await db.categories.find_one({"id": cat_id}, {"_id": 0})
    return doc

# ═══════════════════════════════════════════════════

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

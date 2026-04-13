"""
Tests for: JWT auth, image upload, reorder, admin CRUD (iteration 5)
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

EMAIL = "admin@torino.com"
PASSWORD = "torino2025"

@pytest.fixture(scope="module")
def token():
    r = requests.post(f"{BASE_URL}/api/auth/login", json={"email": EMAIL, "password": PASSWORD})
    assert r.status_code == 200
    return r.json()["token"]

@pytest.fixture(scope="module")
def auth_headers(token):
    return {"Authorization": f"Bearer {token}"}


# ── Auth tests ──

def test_login_success():
    r = requests.post(f"{BASE_URL}/api/auth/login", json={"email": EMAIL, "password": PASSWORD})
    assert r.status_code == 200
    data = r.json()
    assert "token" in data
    assert data["email"] == EMAIL

def test_login_wrong_password():
    r = requests.post(f"{BASE_URL}/api/auth/login", json={"email": EMAIL, "password": "wrongpass"})
    assert r.status_code == 401

def test_login_missing_fields():
    r = requests.post(f"{BASE_URL}/api/auth/login", json={"email": EMAIL})
    assert r.status_code == 400

def test_auth_me(auth_headers):
    r = requests.get(f"{BASE_URL}/api/auth/me", headers=auth_headers)
    assert r.status_code == 200
    assert r.json()["email"] == EMAIL

def test_auth_me_no_token():
    r = requests.get(f"{BASE_URL}/api/auth/me")
    assert r.status_code == 401

# ── Protected endpoint 401 without token ──

def test_admin_menu_no_token():
    r = requests.get(f"{BASE_URL}/api/admin/menu")
    assert r.status_code == 401

def test_admin_create_no_token():
    r = requests.post(f"{BASE_URL}/api/admin/menu", json={"name": "Test", "price": 10, "category": "test"})
    assert r.status_code == 401

def test_admin_reorder_no_token():
    r = requests.put(f"{BASE_URL}/api/admin/menu/reorder", json={"item_ids": []})
    assert r.status_code == 401

def test_admin_upload_no_token():
    r = requests.post(f"{BASE_URL}/api/admin/upload")
    assert r.status_code in (401, 422)  # 422 if no file provided but auth check comes first

# ── DB status (no auth) ──

def test_db_status_no_auth():
    r = requests.get(f"{BASE_URL}/api/admin/db-status")
    assert r.status_code == 200
    data = r.json()
    assert "items" in data and "categories" in data

# ── Admin CRUD ──

def test_admin_get_menu(auth_headers):
    r = requests.get(f"{BASE_URL}/api/admin/menu", headers=auth_headers)
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert len(items) > 0

def test_admin_create_edit_delete(auth_headers):
    # Create
    r = requests.post(f"{BASE_URL}/api/admin/menu", headers=auth_headers,
                      json={"name": "TEST_Item_Auth", "price": 99, "category": "beverages", "image_url": "https://example.com/img.jpg"})
    assert r.status_code == 200
    item = r.json()
    assert item["name"] == "TEST_Item_Auth"
    assert item["image_url"] == "https://example.com/img.jpg"
    item_id = item["id"]

    # Edit
    r2 = requests.put(f"{BASE_URL}/api/admin/menu/{item_id}", headers=auth_headers,
                      json={"name": "TEST_Item_Auth_Updated", "image_url": "https://example.com/img2.jpg"})
    assert r2.status_code == 200
    assert r2.json()["name"] == "TEST_Item_Auth_Updated"
    assert r2.json()["image_url"] == "https://example.com/img2.jpg"

    # Delete
    r3 = requests.delete(f"{BASE_URL}/api/admin/menu/{item_id}", headers=auth_headers)
    assert r3.status_code == 200

def test_reorder(auth_headers):
    # Get first few items
    r = requests.get(f"{BASE_URL}/api/admin/menu", headers=auth_headers)
    items = r.json()[:3]
    ids = [it["id"] for it in items]
    # Reverse order
    r2 = requests.put(f"{BASE_URL}/api/admin/menu/reorder", headers=auth_headers, json={"item_ids": list(reversed(ids))})
    assert r2.status_code == 200
    assert r2.json()["success"] is True

def test_visibility_toggle(auth_headers):
    r = requests.get(f"{BASE_URL}/api/admin/menu", headers=auth_headers)
    item = r.json()[0]
    item_id = item["id"]
    orig_vis = item.get("visible", True)
    r2 = requests.patch(f"{BASE_URL}/api/admin/menu/{item_id}/visibility", headers=auth_headers)
    assert r2.status_code == 200
    assert r2.json()["visible"] == (not orig_vis)
    # Restore
    requests.patch(f"{BASE_URL}/api/admin/menu/{item_id}/visibility", headers=auth_headers)

def test_public_menu_no_auth():
    r = requests.get(f"{BASE_URL}/api/menu")
    assert r.status_code == 200
    assert isinstance(r.json(), list)

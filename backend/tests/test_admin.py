"""Admin panel backend tests - CRUD for menu items, settings, categories"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestPublicEndpoints:
    def test_get_public_menu(self):
        res = requests.get(f"{BASE_URL}/api/menu")
        assert res.status_code == 200
        data = res.json()
        assert isinstance(data, list)
        print(f"Public menu: {len(data)} visible items")

    def test_get_settings(self):
        res = requests.get(f"{BASE_URL}/api/settings")
        assert res.status_code == 200
        data = res.json()
        assert "logo_text" in data
        print(f"Settings: {data}")

    def test_get_categories(self):
        res = requests.get(f"{BASE_URL}/api/categories")
        assert res.status_code == 200
        data = res.json()
        assert isinstance(data, list)
        print(f"Categories: {len(data)}")

class TestAdminDBStatus:
    def test_db_status(self):
        res = requests.get(f"{BASE_URL}/api/admin/db-status")
        assert res.status_code == 200
        data = res.json()
        assert "items" in data
        assert "categories" in data
        assert "settings" in data
        print(f"DB status: {data}")

class TestAdminMenuCRUD:
    created_id = None

    def test_get_admin_menu(self):
        res = requests.get(f"{BASE_URL}/api/admin/menu")
        assert res.status_code == 200
        data = res.json()
        assert isinstance(data, list)
        print(f"Admin menu: {len(data)} items")

    def test_create_menu_item(self):
        payload = {
            "name": "TEST_AdminItem",
            "description": "Test item for admin",
            "price": 199,
            "category": "test-cat",
            "calories": 100,
            "dietaryTags": ["vegan"],
            "ingredients": ["water"],
            "healthAdvantages": "Healthy",
            "visible": True
        }
        res = requests.post(f"{BASE_URL}/api/admin/menu", json=payload)
        assert res.status_code == 200
        data = res.json()
        assert data["name"] == "TEST_AdminItem"
        assert "id" in data
        TestAdminMenuCRUD.created_id = data["id"]
        print(f"Created item with id: {data['id']}")

    def test_update_menu_item(self):
        if not TestAdminMenuCRUD.created_id:
            pytest.skip("No created item to update")
        res = requests.put(f"{BASE_URL}/api/admin/menu/{TestAdminMenuCRUD.created_id}", json={"price": 299, "name": "TEST_AdminItemUpdated"})
        assert res.status_code == 200
        data = res.json()
        assert data["price"] == 299
        print(f"Updated item: {data}")

    def test_toggle_visibility(self):
        if not TestAdminMenuCRUD.created_id:
            pytest.skip("No created item")
        res = requests.patch(f"{BASE_URL}/api/admin/menu/{TestAdminMenuCRUD.created_id}/visibility")
        assert res.status_code == 200
        data = res.json()
        assert "visible" in data
        print(f"Visibility toggled: {data}")

    def test_hidden_item_not_in_public_menu(self):
        if not TestAdminMenuCRUD.created_id:
            pytest.skip("No created item")
        # First make it hidden
        toggle = requests.patch(f"{BASE_URL}/api/admin/menu/{TestAdminMenuCRUD.created_id}/visibility")
        assert toggle.status_code == 200
        vis = toggle.json()["visible"]
        if vis:
            # toggle again to hide
            toggle2 = requests.patch(f"{BASE_URL}/api/admin/menu/{TestAdminMenuCRUD.created_id}/visibility")
            vis = toggle2.json()["visible"]
        
        assert vis == False
        # Check public menu doesn't contain it
        pub = requests.get(f"{BASE_URL}/api/menu")
        ids = [i.get("id") for i in pub.json()]
        assert TestAdminMenuCRUD.created_id not in ids
        print("Hidden item correctly excluded from public menu")

    def test_delete_menu_item(self):
        if not TestAdminMenuCRUD.created_id:
            pytest.skip("No created item to delete")
        res = requests.delete(f"{BASE_URL}/api/admin/menu/{TestAdminMenuCRUD.created_id}")
        assert res.status_code == 200
        data = res.json()
        assert data.get("success") == True
        print(f"Deleted item {TestAdminMenuCRUD.created_id}")

    def test_delete_nonexistent_item(self):
        res = requests.delete(f"{BASE_URL}/api/admin/menu/nonexistent-item-id-12345")
        assert res.status_code == 404

class TestAdminSettings:
    def test_update_settings(self):
        payload = {"logo_text": "TEST_TORINO", "tagline": "Test Tagline"}
        res = requests.put(f"{BASE_URL}/api/admin/settings", json=payload)
        assert res.status_code == 200
        data = res.json()
        assert data["logo_text"] == "TEST_TORINO"
        print(f"Settings updated: {data}")

    def test_settings_reflected_in_public(self):
        # Restore settings
        requests.put(f"{BASE_URL}/api/admin/settings", json={
            "logo_text": "TORINO",
            "tagline": "Eat Fresh • Sip Better • Stay Social"
        })
        res = requests.get(f"{BASE_URL}/api/settings")
        assert res.status_code == 200
        data = res.json()
        assert data["logo_text"] == "TORINO"
        print("Settings reflected in public endpoint")

class TestAdminCategories:
    def test_update_category(self):
        cats = requests.get(f"{BASE_URL}/api/categories").json()
        if not cats:
            pytest.skip("No categories available")
        cat = next((c for c in cats if c.get("id") != "all"), None)
        if not cat:
            pytest.skip("No non-all category found")
        cat_id = cat["id"]
        original_name = cat["name"]
        res = requests.put(f"{BASE_URL}/api/admin/categories/{cat_id}", json={"name": original_name, "subtitle": "TEST subtitle"})
        assert res.status_code == 200
        data = res.json()
        assert data["subtitle"] == "TEST subtitle"
        print(f"Category updated: {data}")
        # restore
        requests.put(f"{BASE_URL}/api/admin/categories/{cat_id}", json={"subtitle": cat.get("subtitle", "")})

    def test_update_nonexistent_category(self):
        res = requests.put(f"{BASE_URL}/api/admin/categories/nonexistent-cat-99999", json={"name": "test"})
        assert res.status_code == 404

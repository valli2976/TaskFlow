from fastapi.testclient import TestClient
from app.main import app
import uuid

client = TestClient(app)

def test_health():
    assert client.get('/health').json()['status'] == 'ok'

def test_register_login_and_task_due_date():
    email = f'{uuid.uuid4().hex}@example.com'
    response = client.post('/auth/register', json={
        'email': email, 'password': 'StrongPass123', 'full_name': 'Test User'
    })
    assert response.status_code == 201
    token = client.post('/auth/login', data={'username': email, 'password': 'StrongPass123'})
    assert token.status_code == 200
    headers = {'Authorization': f"Bearer {token.json()['access_token']}"}
    task = client.post('/tasks', headers=headers, json={
        'title': 'Prepare interview', 'priority': 'high', 'due_date': '2026-12-30'
    })
    assert task.status_code == 201
    assert task.json()['due_date'] == '2026-12-30'

def auth():
    email = f'{uuid.uuid4().hex}@example.com'
    client.post('/auth/register', json={'email': email, 'password': 'StrongPass123'})
    token = client.post('/auth/login', data={'username': email, 'password': 'StrongPass123'}).json()
    return {'Authorization': f"Bearer {token['access_token']}"}

def test_users_cannot_touch_each_others_tasks():
    owner, other = auth(), auth()
    task_id = client.post('/tasks', headers=owner, json={'title': 'Private'}).json()['id']
    assert client.get('/tasks', headers=other).json() == []
    assert client.patch(f'/tasks/{task_id}', headers=other, json={'title': 'x'}).status_code == 404
    assert client.delete(f'/tasks/{task_id}', headers=other).status_code == 404

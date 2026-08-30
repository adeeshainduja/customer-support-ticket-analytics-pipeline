from sqlalchemy import create_engine

engine = create_engine("postgresql://postgres:(password)@localhost:5432/support_ticket_db")

try:
    conn = engine.connect()
    print("✅ Connected to PostgreSQL successfully!")
    conn.close()
except Exception as e:
    print("❌ Connection failed:", e)

import pandas as pd
from sqlalchemy import create_engine

# Load CSV
df = pd.read_csv("data/customer_support_data.csv")

# =====================
# DATA CLEANING
# =====================

# Convert dates
df["created_date"] = pd.to_datetime(df["created_date"])
df["resolved_date"] = pd.to_datetime(df["resolved_date"], errors="coerce")

# Fill missing values (important for SQL)
df["resolution_time_hours"] = df["resolution_time_hours"].fillna(0)
df["satisfaction_score"] = df["satisfaction_score"].fillna(0)

# =====================
# POSTGRES CONNECTION
# =====================

DB_USER = "postgres"
DB_PASSWORD = "your_password"
DB_HOST = "localhost"
DB_PORT = "5432"
DB_NAME = "support_ticket_db"

engine = create_engine(
    f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)

# =====================
# LOAD INTO POSTGRES
# =====================

df.to_sql(
    "customer_support_tickets",
    engine,
    if_exists="replace",
    index=False
)

print("Data loaded successfully into PostgreSQL!")
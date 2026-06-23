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

engine = create_engine(
    "postgresql://postgres:780416@localhost:5432/support_ticket_db"
)

# =====================
# LOAD INTO POSTGRES
# =====================

df.to_sql(
    "customer_support_tickets",
    engine,
    if_exists="replace",
    index=False,
    method="multi"
)

print("Data loaded successfully into PostgreSQL!")

print(df.shape)
print("Inserted rows:", len(df))
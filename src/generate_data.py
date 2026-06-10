import pandas as pd
import random
from faker import Faker
from datetime import timedelta
import os

fake = Faker()

# Number of rows
NUM_RECORDS = 5000

# Data options
channels = ["Email", "Phone", "Live Chat", "Social Media", "Web Form"]
categories = [
    "Billing Issue",
    "Technical Problem",
    "Account Access",
    "Product Inquiry",
    "Refund Request",
    "Delivery Issue",
    "Complaint",
    "Feature Request"
]
priorities = ["Low", "Medium", "High", "Critical"]
statuses = ["Open", "In Progress", "Resolved", "Closed"]
agents = [
    "Nimal Perera",
    "Kamal Silva",
    "Saman Kumara",
    "Ishara Fernando",
    "Dinuka Jayasuriya",
    "Malith Wijesinghe",
    "Tharushi Perera",
    "Hasini Silva",
    "Ravindu Fernando",
    "Anjali Jayawardena"
]

data = []

for i in range(1, NUM_RECORDS + 1):
    ticket_id = f"TCKT-{i:05d}"
    customer_name = fake.name()
    customer_email = fake.email()

    channel = random.choice(channels)
    category = random.choice(categories)
    priority = random.choice(priorities)
    status = random.choice(statuses)
    agent_name = random.choice(agents)

    created_date = fake.date_time_between(start_date="-1y", end_date="now")

    # If ticket is resolved or closed, add resolved date
    if status in ["Resolved", "Closed"]:
        resolution_hours = random.randint(1, 120)
        resolved_date = created_date + timedelta(hours=resolution_hours)
        resolution_time_hours = resolution_hours
        satisfaction_score = random.randint(1, 5)
    else:
        resolved_date = None
        resolution_time_hours = None
        satisfaction_score = None

    data.append({
        "ticket_id": ticket_id,
        "customer_name": customer_name,
        "customer_email": customer_email,
        "channel": channel,
        "category": category,
        "priority": priority,
        "status": status,
        "agent_name": agent_name,
        "created_date": created_date,
        "resolved_date": resolved_date,
        "resolution_time_hours": resolution_time_hours,
        "satisfaction_score": satisfaction_score
    })

# Create DataFrame
df = pd.DataFrame(data)

# Create data folder if not exists
os.makedirs("data", exist_ok=True)

# Save CSV
df.to_csv("data/customer_support_data.csv", index=False)

print("customer_support_data.csv created successfully!")
print(f"Total records: {NUM_RECORDS}")
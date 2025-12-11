import sys
import os
from groq import Groq
from dotenv import load_dotenv

# 1. SETUP: Configure your API Key
load_dotenv() # Read the .env file
API_KEY = os.getenv("GROQ_API_KEY") # Get the value

if not API_KEY:
    print("ERROR: GROQ_API_KEY not found in .env file")
    sys.exit(1)

# 2. THE SCHEMA CONTEXT
DB_SCHEMA = """
Table: transactions
Columns:
- id (INTEGER)
- product_name (TEXT)
- category (TEXT)
- amount (REAL)
- sale_date (DATE)
- region (TEXT)
"""

def generate_sql(user_question):
    client = Groq(api_key=API_KEY)

    prompt = f"""
    You are a SQL expert. Convert the user's natural language question into a valid SQL query for SQLite.
    
    Database Schema:
    {DB_SCHEMA}

    Rules:
    1. Output ONLY the SQL query. No markdown, no explanations, no backticks.
    2. Use 'LIKE' for text searches to be flexible.
    3. Do not start with ```sql. Just the raw query.

    Examples:
    User: "Show me all electronics."
    SQL: SELECT * FROM transactions WHERE category = 'Electronics';

    User: "Total sales in the North region?"
    SQL: SELECT SUM(amount) FROM transactions WHERE region = 'North';

    User: "{user_question}"
    SQL:
    """

    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile", 
            messages=[
                {"role": "system", "content": "You are a SQL generator. Output only valid SQL."},
                {"role": "user", "content": prompt}
            ],
            temperature=0, # Keeps output strict and deterministic
            max_tokens=100,
        )
        
        # Cleanup: Remove backticks or extra whitespace if the AI adds them
        sql_query = completion.choices[0].message.content
        sql_query = sql_query.replace('```sql', '').replace('```', '').strip()
        return sql_query

    except Exception as e:
        return f"API_ERROR: {str(e)}"

if __name__ == "__main__":
    if len(sys.argv) > 1:
        question = sys.argv[1]
        sql = generate_sql(question)
        print(sql)
    else:
        print("ERROR: No question provided.")
from flask import Flask, jsonify
import sqlite3
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

DB_FILE = "../../db/adatbazis" 

@app.route("/tables")

def tables():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    ages_rows = cursor.execute("select * from ages").fetchall()
    ages = [list(row) for row in ages_rows]
    building_rows = cursor.execute("select * from buildings").fetchall()
    buildings = [list(row) for row in building_rows]    
    technology_rows = cursor.execute("select * from technologies").fetchall()
    technologies = [list(row) for row in technology_rows]
    
    conn.close()
    
    return jsonify({
        "ages": ages,
        "buildings": buildings,
        "technologies": technologies
        })

if __name__ == "__main__":
    app.run(port=5000)

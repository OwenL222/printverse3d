from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import os

app = Flask(__name__)

# CORS configuration for production
allowed_origins = [
    'https://printverse3d.co',
    'https://www.printverse3d.co',
    'http://localhost:5173',  # Keep for local development
    'http://127.0.0.1:5173',
]

# Allow custom origin from environment variable
if os.getenv('ALLOWED_ORIGINS'):
    allowed_origins.extend(os.getenv('ALLOWED_ORIGINS').split(','))

CORS(app, origins=allowed_origins)

# Sample data for 3D printing services
materials = {
    "pla": {"name": "PLA", "price_per_gram": 0.10, "description": "Easy to print, biodegradable"},
    "abs": {"name": "ABS", "price_per_gram": 0.12, "description": "Durable, heat resistant"},
    "petg": {"name": "PETG", "price_per_gram": 0.15, "description": "Strong, chemical resistant"},
    "tpu": {"name": "TPU", "price_per_gram": 0.20, "description": "Flexible, rubber-like"}
}

projects = [
    {"id": 1, "name": "Mechanical Gear", "material": "PLA", "size": "50mm", "price": 15.50},
    {"id": 2, "name": "Architectural Model", "material": "ABS", "size": "200mm", "price": 45.00},
    {"id": 3, "name": "Phone Case", "material": "TPU", "size": "150mm", "price": 25.00},
    {"id": 4, "name": "Miniature Figure", "material": "PLA", "size": "30mm", "price": 8.50},
    {"id": 5, "name": "Custom Bracket", "material": "PETG", "size": "80mm", "price": 18.75},
    {"id": 6, "name": "Decorative Vase", "material": "PLA", "size": "120mm", "price": 22.00}
]

@app.route("/api/hello")
def hello():
    return jsonify(message="Hello from PrintVerse3D API!")

@app.route("/api/materials")
def get_materials():
    return jsonify(materials)

@app.route("/api/projects")
def get_projects():
    return jsonify(projects)

@app.route("/api/calculate-price", methods=["POST"])
def calculate_price():
    try:
        data = request.get_json()
        material = data.get("material", "pla")
        weight = float(data.get("weight", 0))
        print_time = float(data.get("print_time", 0))
        
        if material not in materials:
            return jsonify({"error": "Invalid material"}), 400
        
        material_price = materials[material]["price_per_gram"]
        material_cost = weight * material_price
        time_cost = print_time * 2.50  # $2.50 per hour
        setup_fee = 5.00
        
        total = material_cost + time_cost + setup_fee
        
        return jsonify({
            "material_cost": round(material_cost, 2),
            "time_cost": round(time_cost, 2),
            "setup_fee": setup_fee,
            "total": round(total, 2)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/api/contact", methods=["POST"])
def submit_contact():
    try:
        data = request.get_json()
        name = data.get("name", "")
        email = data.get("email", "")
        message = data.get("message", "")
        
        # In a real app, you'd save this to a database
        # For now, just return success
        return jsonify({
            "success": True,
            "message": "Thank you for your message! We'll get back to you soon."
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/api/services")
def get_services():
    services = [
        {
            "id": 1,
            "name": "Prototyping",
            "description": "Rapid prototyping for product development and testing",
            "features": ["Concept validation", "Design iteration", "Functional testing"],
            "starting_price": 25.00
        },
        {
            "id": 2,
            "name": "Custom Parts",
            "description": "One-off custom parts for repairs and unique applications",
            "features": ["Replacement parts", "Custom brackets", "Specialized tools"],
            "starting_price": 15.00
        },
        {
            "id": 3,
            "name": "Art & Sculptures",
            "description": "Creative 3D printed art pieces and decorative items",
            "features": ["Miniatures", "Decorative objects", "Artistic sculptures"],
            "starting_price": 20.00
        }
    ]
    return jsonify(services)

if __name__ == "__main__":
    port = int(os.getenv('PORT', 5001))
    debug = os.getenv('FLASK_ENV') == 'development'
    host = os.getenv('HOST', '0.0.0.0')
    app.run(host=host, port=port, debug=debug)


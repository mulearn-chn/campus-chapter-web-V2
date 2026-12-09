from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


# Placeholder API. Replace with Postgres-backed data (Supabase/Neon) when ready.
@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "chapter": "CHN"})


@app.get("/api/events")
def events():
    # TODO: fetch from Postgres
    return jsonify({"events": []})


if __name__ == "__main__":
    app.run(debug=True, port=5000)

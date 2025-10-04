from __future__ import annotations
from flask import Flask, render_template
import os


def create_app() -> Flask:
    app = Flask(
        __name__,
        template_folder=os.path.join(os.path.dirname(__file__), "templates"),
        static_folder=os.path.join(os.path.dirname(__file__), "static"),
    )

    @app.get("/")
    def index():
        return render_template("index.html")

    return app


app = create_app()

if __name__ == "__main__":
    # Allow overriding port/host via env for flexibility
    host = os.environ.get("FLASK_RUN_HOST", "0.0.0.0")
    port_str = os.environ.get("FLASK_RUN_PORT", "5000")
    try:
        port = int(port_str)
    except ValueError:
        port = 5000
    debug = os.environ.get("FLASK_DEBUG", "1") == "1"
    app.run(host=host, port=port, debug=debug)

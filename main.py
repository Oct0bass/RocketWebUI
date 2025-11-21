#!/usr/bin/env -S sh -c 'exec "$(dirname $0)/env/bin/python3" "$0" "$@"'

import flask
import gpiozero

from control import Control


app = flask.Flask(__name__)

VALVES = {
    "fill": Control(gpiozero.Servo(17), "Fill"),
    "relief": Control(gpiozero.Servo(19), "Relief")
}

launched = False

@app.get("/")
def index():
    return flask.render_template("index.jinja", valves=VALVES)

@app.get("/valves/<id>")
def valve_status(id):
    return flask.jsonify({
        "open": VALVES[id].open
    })

@app.get("/valves")
def all_valves_status():
    return flask.jsonify({id: valve.open for id, valve in VALVES.items()})

@app.post("/valves/<id>")
def update_valve(id):
    VALVES[id].open = flask.request.get_json()["open"]
    return valve_status(id)

@app.get("/launch")
def launch_status():
    return launched

@app.post("/launch")
def begin_launch():
    #TODO implement this
    launched = True

app.run()

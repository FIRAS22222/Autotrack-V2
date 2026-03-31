import paho.mqtt.client as mqtt
import json
import time
import random
import math
from datetime import datetime, timezone

MQTT_BROKER = "localhost"
MQTT_PORT   = 1883
VEHICLE_ID  = "METTEZ-VOTRE-UUID-ICI"
TOPIC       = f"autotrack/vehicles/{VEHICLE_ID}/telemetry"

START_LAT = 36.8065
START_LON = 10.1815

class VehicleSimulator:
    def __init__(self):
        self.lat         = START_LAT
        self.lon         = START_LON
        self.speed       = 0.0
        self.fuel        = 100.0
        self.engine_temp = 20.0
        self.battery     = 12.6
        self.direction   = random.uniform(0, 360)

    def update(self):
        self.direction   += random.uniform(-10, 10)
        speed_kmh         = random.uniform(20, 90)
        self.speed        = round(speed_kmh, 1)
        speed_ms          = speed_kmh / 3.6
        self.lat         += math.cos(math.radians(self.direction)) * speed_ms * 0.000009
        self.lon         += math.sin(math.radians(self.direction)) * speed_ms * 0.000009
        self.fuel         = max(0.0, self.fuel - random.uniform(0.02, 0.06))
        if self.engine_temp < 90:
            self.engine_temp += random.uniform(0.5, 2.5)
        else:
            self.engine_temp = round(90 + random.uniform(-1.5, 1.5), 1)
        self.battery      = round(12.6 + random.uniform(-0.15, 0.15), 2)

    def to_payload(self):
        return json.dumps({
            "vehicle_id"    : "51e80b3b-ef63-46bd-9742-8261db43875a",
            "timestamp"     : datetime.now(timezone.utc).isoformat(),
            "latitude"      : round(self.lat, 6),
            "longitude"     : round(self.lon, 6),
            "speed"         : self.speed,
            "fuel_level"    : round(self.fuel, 2),
            "engine_temp"   : round(self.engine_temp, 1),
            "battery_level" : self.battery,
        })

def on_connect(client, userdata, flags, rc):
    if rc == 0:
        print("[OK] Connecté au broker MQTT")
    else:
        print(f"[ERREUR] Code: {rc}")

def main():
    sim    = VehicleSimulator()
    client = mqtt.Client(client_id=f"sim-{VEHICLE_ID[:8]}")
    client.on_connect = on_connect

    print(f"Connexion à {MQTT_BROKER}:{MQTT_PORT}...")
    try:
        client.connect(MQTT_BROKER, MQTT_PORT, keepalive=60)
    except ConnectionRefusedError:
        print("[ERREUR] Mosquitto inaccessible. Vérifiez docker ps.")
        return

    client.loop_start()
    print(f"Topic: {TOPIC}")
    print("Ctrl+C pour arrêter\n")

    try:
        while True:
            sim.update()
            payload = sim.to_payload()
            client.publish(TOPIC, payload, qos=1)
            print(
                f"[{datetime.now().strftime('%H:%M:%S')}] "
                f"speed={sim.speed:5.1f}km/h | "
                f"fuel={sim.fuel:5.1f}% | "
                f"temp={sim.engine_temp:4.1f}°C"
            )
            time.sleep(2)
    except KeyboardInterrupt:
        print("\n[STOP] Arrêté.")
    finally:
        client.loop_stop()
        client.disconnect()

if __name__ == "__main__":
    main()
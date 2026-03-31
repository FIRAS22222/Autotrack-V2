-- Activer TimescaleDB
CREATE EXTENSION IF NOT EXISTS timescaledb;

-- Tables principales
CREATE TABLE IF NOT EXISTS vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registration_number VARCHAR(20) UNIQUE NOT NULL,
    brand VARCHAR(50),
    model VARCHAR(50),
    year INTEGER,
    vin VARCHAR(17) UNIQUE,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS drivers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    license_number VARCHAR(20) UNIQUE,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS trips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID REFERENCES vehicles(id),
    driver_id UUID REFERENCES drivers(id),
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ,
    start_odometer INTEGER,
    end_odometer INTEGER,
    status VARCHAR(20) DEFAULT 'in_progress',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table de données temporelles avec TimescaleDB
CREATE TABLE IF NOT EXISTS sensor_data (
    id UUID DEFAULT gen_random_uuid(),
    vehicle_id UUID NOT NULL REFERENCES vehicles(id),
    trip_id UUID REFERENCES trips(id),
    timestamp TIMESTAMPTZ NOT NULL,
    gps_latitude DOUBLE PRECISION,
    gps_longitude DOUBLE PRECISION,
    speed_kmh NUMERIC(5,2),
    engine_rpm INTEGER,
    fuel_level NUMERIC(5,2),
    coolant_temp NUMERIC(5,2),
    battery_voltage NUMERIC(4,2),
    odometer INTEGER
);

-- Convertir sensor_data en hypertable TimescaleDB
SELECT create_hypertable('sensor_data', 'timestamp', if_not_exists => TRUE);

-- Créer des index
CREATE INDEX idx_sensor_data_vehicle_time ON sensor_data (vehicle_id, timestamp DESC);
CREATE INDEX idx_sensor_data_trip ON sensor_data (trip_id, timestamp);

-- Table des alertes
CREATE TABLE IF NOT EXISTS alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID REFERENCES vehicles(id),
    driver_id UUID REFERENCES drivers(id),
    trip_id UUID REFERENCES trips(id),
    alert_type VARCHAR(50) NOT NULL,
    severity VARCHAR(20) DEFAULT 'medium',
    message TEXT,
    data JSONB,
    acknowledged BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour les alertes
CREATE INDEX idx_alerts_vehicle ON alerts(vehicle_id, created_at DESC);
CREATE INDEX idx_alerts_unacknowledged ON alerts(acknowledged, created_at DESC);

-- Fonction de mise à jour automatique
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_vehicles_updated_at 
    BEFORE UPDATE ON vehicles 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_drivers_updated_at 
    BEFORE UPDATE ON drivers 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insertion de données de test
INSERT INTO vehicles (registration_number, brand, model, year, vin) VALUES
    ('ABC-123', 'Renault', 'Trafic', 2022, 'VF1ABCDEF12345678'),
    ('XYZ-789', 'Citroën', 'Jumper', 2023, 'VF2XYZABC98765432'),
    ('DEF-456', 'Peugeot', 'Boxer', 2021, 'VF3DEFGHI45678901')
ON CONFLICT (registration_number) DO NOTHING;

INSERT INTO drivers (first_name, last_name, email, phone, license_number) VALUES
    ('Jean', 'Dupont', 'jean.dupont@example.com', '0612345678', 'B123456789'),
    ('Marie', 'Martin', 'marie.martin@example.com', '0687654321', 'B987654321'),
    ('Pierre', 'Durand', 'pierre.durand@example.com', '0655555555', 'B555555555')
ON CONFLICT (email) DO NOTHING;
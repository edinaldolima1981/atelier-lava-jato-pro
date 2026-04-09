-- Supabase Schema for Atelier App
-- Execute this in your Supabase SQL Editor

-- Staff Table
CREATE TABLE IF NOT EXISTS staff (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  photo TEXT,
  status TEXT DEFAULT 'offline',
  current_service_id TEXT,
  completed_today INTEGER DEFAULT 0,
  rating DECIMAL DEFAULT 5.0,
  start_time TEXT,
  role TEXT,
  cpf TEXT,
  rg TEXT,
  pis TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  birth_date TEXT,
  hire_date TEXT,
  salary DECIMAL,
  commission DECIMAL,
  bank_details JSONB,
  emergency_contact JSONB,
  authorized BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Queue Table
CREATE TABLE IF NOT EXISTS queue (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  plate TEXT NOT NULL,
  vehicle TEXT NOT NULL,
  service TEXT NOT NULL,
  status TEXT DEFAULT 'waiting',
  time_in_queue TEXT,
  box TEXT,
  start_time BIGINT,
  assigned_staff_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customers Table
CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  points INTEGER DEFAULT 0,
  visit_count INTEGER DEFAULT 0,
  last_visit TEXT,
  vehicles JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Settings Table
CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY DEFAULT 'global',
  config JSONB,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Realtime for all tables
-- Note: You might need to enable this manually in the Supabase Dashboard -> Database -> Replication
-- ALTER PUBLICATION supabase_realtime ADD TABLE staff;
-- ALTER PUBLICATION supabase_realtime ADD TABLE queue;
-- ALTER PUBLICATION supabase_realtime ADD TABLE customers;
-- ALTER PUBLICATION supabase_realtime ADD TABLE settings;

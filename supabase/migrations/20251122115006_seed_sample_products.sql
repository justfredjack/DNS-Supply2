/*
  # Seed Sample Products

  1. Initial Data
    - Add sample products across all categories (PPE, Diagnostic Tools, Consumables, Surgical Supplies)
    - Products include realistic names, descriptions, prices, and stock quantities
    
  2. Purpose
    - Provides initial data for testing and demonstration
    - Ensures all product categories are represented
*/

INSERT INTO products (name, description, category, price, stock_quantity, image_url) VALUES
  ('N95 Respirator Masks (Box of 20)', 'NIOSH-approved N95 respirator masks providing 95% filtration efficiency. Ideal for medical professionals in high-risk environments.', 'PPE', 45.99, 250, 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg'),
  ('Disposable Surgical Gloves (Box of 100)', 'Latex-free nitrile gloves, powder-free, textured for superior grip. Medical grade protection.', 'PPE', 24.99, 500, 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg'),
  ('Face Shields (Pack of 10)', 'Clear protective face shields with comfortable foam padding and adjustable elastic band.', 'PPE', 29.99, 180, 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg'),
  ('Isolation Gowns (Pack of 25)', 'Fluid-resistant disposable isolation gowns with elastic cuffs and tie closures.', 'PPE', 89.99, 120, null),
  
  ('Digital Blood Pressure Monitor', 'Automatic upper arm blood pressure monitor with large LCD display, irregular heartbeat detection, and memory storage.', 'Diagnostic Tools', 79.99, 85, 'https://images.pexels.com/photos/7108344/pexels-photo-7108344.jpeg'),
  ('Pulse Oximeter', 'Fingertip pulse oximeter with LED display showing SpO2 levels and pulse rate. Compact and battery-operated.', 'Diagnostic Tools', 34.99, 200, 'https://images.pexels.com/photos/7108335/pexels-photo-7108335.jpeg'),
  ('Digital Thermometer (Pack of 5)', 'Fast-reading digital thermometers with fever alert and memory recall. Waterproof design.', 'Diagnostic Tools', 44.99, 150, null),
  ('Stethoscope - Professional Grade', 'High-quality acoustic stethoscope with dual-head chest piece. Latex-free tubing.', 'Diagnostic Tools', 124.99, 65, 'https://images.pexels.com/photos/4167541/pexels-photo-4167541.jpeg'),
  ('Blood Glucose Monitor Kit', 'Complete glucose monitoring system with lancing device, test strips, and carrying case.', 'Diagnostic Tools', 54.99, 95, null),
  
  ('Sterile Gauze Pads 4x4 (Box of 100)', 'Individually wrapped sterile gauze pads for wound care and general medical use.', 'Consumables', 18.99, 400, null),
  ('Medical Adhesive Tape (Pack of 12)', 'Hypoallergenic medical tape, 1-inch width, gentle on skin, strong adhesion.', 'Consumables', 15.99, 300, null),
  ('Alcohol Prep Pads (Box of 200)', 'Saturated with 70% isopropyl alcohol for effective skin preparation before injections.', 'Consumables', 12.99, 450, null),
  ('Disposable Syringes 10ml (Box of 100)', 'Sterile single-use syringes with Luer lock tip. Individually wrapped.', 'Consumables', 39.99, 220, null),
  ('Cotton Swabs - Medical Grade (Pack of 1000)', 'Sterile cotton-tipped applicators for wound care and sample collection.', 'Consumables', 22.99, 280, null),
  ('Bandage Rolls - Elastic (Pack of 24)', 'Self-adherent elastic bandage wraps, 4-inch width, for sprains and general support.', 'Consumables', 34.99, 175, null),
  
  ('Surgical Scalpel Blades (Box of 100)', 'Precision stainless steel scalpel blades, size 10, sterile and individually wrapped.', 'Surgical Supplies', 65.99, 140, null),
  ('Surgical Suture Kit', 'Complete suture kit with various needle sizes and thread types. Includes needle holder and scissors.', 'Surgical Supplies', 189.99, 55, null),
  ('Hemostatic Forceps (Set of 4)', 'Surgical-grade stainless steel hemostatic forceps in various sizes. Autoclavable.', 'Surgical Supplies', 145.99, 45, null),
  ('Surgical Drapes - Sterile (Pack of 20)', 'Disposable surgical drapes with adhesive strips, fluid-resistant material.', 'Surgical Supplies', 79.99, 90, null),
  ('Surgical Scissors - Mayo Type', 'High-quality stainless steel surgical scissors with straight blades. 6.75 inches.', 'Surgical Supplies', 98.99, 70, null);

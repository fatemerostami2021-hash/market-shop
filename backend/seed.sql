-- seed.sql (sample data, safe to run more than once)

INSERT INTO categories (name, slug) VALUES
  ('Dairy', 'dairy'),
  ('Fruits and Vegetables', 'fruits-vegetables'),
  ('Beverages', 'beverages'),
  ('Household', 'household'),
  ('Meat and Protein', 'protein'),
  ('Bakery', 'bread'),
  ('Breakfast', 'breakfast'),
  ('Snacks', 'snacks'),
  ('Staples', 'staples')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, discount_price, stock, barcode, category_id)
SELECT p.name, p.slug, p.description, p.price, p.discount_price, p.stock, p.barcode, c.id
FROM (VALUES
  ('Fresh Milk 1L',        'fresh-milk-1l',        'Pasteurized whole milk',        45000,  NULL,  120, '6260000000011', 'dairy'),
  ('Plain Yogurt 900g',    'plain-yogurt-900g',    'Creamy plain yogurt',           62000,  58000,  80, '6260000000028', 'dairy'),
  ('White Cheese 400g',    'white-cheese-400g',    'Traditional white cheese',      135000, NULL,   40, '6260000000035', 'dairy'),
  ('Red Apples 1kg',       'red-apples-1kg',       'Fresh red apples',              70000,  65000,  60, '6260000000042', 'fruits-vegetables'),
  ('Tomatoes 1kg',         'tomatoes-1kg',         'Ripe tomatoes',                 38000,  NULL,   90, '6260000000059', 'fruits-vegetables'),
  ('Cucumbers 1kg',        'cucumbers-1kg',        'Fresh cucumbers',               32000,  NULL,   70, '6260000000066', 'fruits-vegetables'),
  ('Mineral Water 1.5L',   'mineral-water-1-5l',   'Natural mineral water',         12000,  NULL,  300, '6260000000073', 'beverages'),
  ('Orange Juice 1L',      'orange-juice-1l',      '100 percent orange juice',      55000,  50000, 100, '6260000000080', 'beverages'),
  ('Dish Soap 750ml',      'dish-soap-750ml',      'Lemon dish washing liquid',     48000,  NULL,   75, '6260000000097', 'household'),
  ('Facial Tissue 200pcs', 'facial-tissue-200pcs', 'Soft 2-ply facial tissue',      30000,  NULL,  150, '6260000000103', 'household'),
  ('Chicken Breast 1kg',   'chicken-breast-1kg',   'Fresh skinless chicken breast', 260000, 240000, 60, '6260000000110', 'protein'),
  ('Ground Beef 500g',     'ground-beef-500g',     'Lean fresh ground beef',        420000, NULL,   35, '6260000000127', 'protein'),
  ('Salmon Fillet 400g',   'salmon-fillet-400g',   'Fresh Atlantic salmon fillet',  690000, 640000, 25, '6260000000134', 'protein'),
  ('Barbari Bread',        'barbari-bread',        'Freshly baked traditional flatbread', 25000, NULL, 100, '6260000000141', 'bread'),
  ('Chocolate Cake 400g',  'chocolate-cake-400g',  'Soft chocolate layer cake',     120000, NULL,   30, '6260000000158', 'bread'),
  ('Natural Honey 500g',   'natural-honey-500g',   'Pure natural honey',            320000, 295000, 40, '6260000000165', 'breakfast'),
  ('Strawberry Jam 380g',  'strawberry-jam-380g',  'Sweet strawberry fruit jam',    78000,  NULL,   85, '6260000000172', 'breakfast'),
  ('Salted Pistachios 250g','salted-pistachios-250g','Roasted and salted pistachios', 290000, 265000, 45, '6260000000189', 'snacks'),
  ('Potato Chips 150g',    'potato-chips-150g',    'Crispy salted potato chips',    42000,  NULL,  200, '6260000000196', 'snacks'),
  ('Basmati Rice 5kg',     'basmati-rice-5kg',     'Long grain basmati rice',       650000, NULL,   50, '6260000000202', 'staples'),
  ('Sunflower Oil 1.8L',   'sunflower-oil-1-8l',   'Refined sunflower cooking oil', 175000, 160000, 90, '6260000000219', 'staples')
) AS p(name, slug, description, price, discount_price, stock, barcode, category_slug)
JOIN categories c ON c.slug = p.category_slug
ON CONFLICT (slug) DO NOTHING;

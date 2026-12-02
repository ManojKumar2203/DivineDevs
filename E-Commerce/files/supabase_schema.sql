-- ====================================================
-- LUMIÈRE — Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ====================================================

-- ── 1. PRODUCTS TABLE ───────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id              SERIAL PRIMARY KEY,
  name            TEXT NOT NULL,
  category        TEXT NOT NULL,
  price           INTEGER NOT NULL,       -- in INR (paise-free)
  original_price  INTEGER NOT NULL,
  badge           TEXT DEFAULT '',
  emoji           TEXT DEFAULT '📦',
  rating          NUMERIC(2,1) DEFAULT 4.5,
  description     TEXT,
  details         TEXT,
  in_stock        BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── 2. ORDERS TABLE ──────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id                  SERIAL PRIMARY KEY,
  order_id            TEXT UNIQUE NOT NULL,
  user_name           TEXT,
  user_email          TEXT,
  items               JSONB,              -- array of {id, name, qty, price}
  total_amount        INTEGER NOT NULL,   -- in INR
  status              TEXT DEFAULT 'pending',
  -- status values: pending | paid | cod_pending | failed | refunded
  payment_method      TEXT DEFAULT 'razorpay',
  razorpay_payment_id TEXT,
  paid_at             TIMESTAMPTZ,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- ── 3. CONTACT MESSAGES TABLE ────────────────────────
CREATE TABLE IF NOT EXISTS contact_messages (
  id          SERIAL PRIMARY KEY,
  first_name  TEXT NOT NULL,
  last_name   TEXT,
  email       TEXT NOT NULL,
  phone       TEXT,
  subject     TEXT,
  message     TEXT NOT NULL,
  is_read     BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── 4. WISHLIST TABLE (optional persistent wishlist) ──
CREATE TABLE IF NOT EXISTS wishlists (
  id          SERIAL PRIMARY KEY,
  user_email  TEXT NOT NULL,
  list_name   TEXT DEFAULT 'Favorites',
  product_ids INTEGER[],
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── 5. ROW-LEVEL SECURITY ────────────────────────────
-- Enable RLS
ALTER TABLE products         ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders           ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists        ENABLE ROW LEVEL SECURITY;

-- Products: public read
CREATE POLICY "Public read products"
  ON products FOR SELECT USING (TRUE);

-- Orders: anyone can insert (guest checkout support), only owner can read
CREATE POLICY "Anyone can create order"
  ON orders FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Owner reads own orders"
  ON orders FOR SELECT
  USING (user_email = auth.jwt() ->> 'email');

CREATE POLICY "Service role can update orders"
  ON orders FOR UPDATE
  USING (TRUE);

-- Contact messages: anyone can insert
CREATE POLICY "Anyone can submit contact"
  ON contact_messages FOR INSERT WITH CHECK (TRUE);

-- Wishlists: owner only
CREATE POLICY "Owner manages wishlist"
  ON wishlists FOR ALL
  USING (user_email = auth.jwt() ->> 'email');

-- ── 6. SEED PRODUCTS ─────────────────────────────────
INSERT INTO products (name, category, price, original_price, badge, emoji, rating, description, details) VALUES
('Venetian Glass Vase',        'Decor',     4299,  5500,  'Sale',    '🏺', 4.8, 'Hand-blown in Venice with gold leaf details — a stunning centrepiece.',   'Dimensions: 30cm H × 14cm W. Care: Wipe with damp cloth.'),
('Aromatic Cedar Candle',      'Fragrance', 1799,  2200,  'Popular', '🕯️',4.9, '90-hour burn with rich cedar, sandalwood, and vanilla. Hand-poured.',     'Weight: 400g. Burn: ~90 hrs. Wick: Cotton.'),
('Moroccan Brass Lantern',     'Lighting',  6499,  7999,  'New',     '🪔', 4.7, 'Hand-etched brass lantern casting beautiful geometric light patterns.',    'H: 45cm. Bulb: E27 max 40W. Indoor use.'),
('Linen Throw Cushion',        'Textiles',  999,   1400,  '',        '🛋️',4.6, 'Belgian linen cushion with feather-down insert. Ivory and sage.',          '50×50cm. 100% Belgian linen. Machine washable.'),
('Marble Tea Coasters (×4)',   'Serveware', 2499,  3200,  'Sale',    '🪨', 4.7, 'Carrara marble coasters with gold metal holder stand. Set of 4.',          'Dia: 10cm each. Cork backing.'),
('Dried Pampas Bouquet',       'Decor',     1599,  2000,  '',        '🌾', 4.5, 'Ethically harvested dried pampas — minimal, natural, and elegant.',        'Height: ~70cm. Long lasting (1+ year).'),
('Rattan Pendant Light',       'Lighting',  8999,  11000, 'New',     '💡', 4.8, 'Handwoven rattan pendant casting warm, dappled glow.',                     'Dia: 55cm. Adjustable drop up to 150cm.'),
('Cashmere Throw Blanket',     'Textiles',  12499, 15000, 'Popular', '🧣', 4.9, '100% Grade-A Mongolian cashmere in herringbone weave. Impossibly soft.',   '130×180cm. 100% cashmere. Dry clean only.'),
('Ceramic Pour-Over Set',      'Serveware', 3299,  4000,  '',        '☕', 4.7, 'Matte stoneware pour-over, carafe, and two espresso cups.',                'Carafe: 600ml. Cups: 120ml. Hand wash.'),
('Gold Leaf Wall Mirror',      'Decor',     14999, 18000, 'Sale',    '🪞', 4.9, 'Arch mirror with hand-applied 24K gold leaf frame. A statement piece.',    'H: 120cm, W: 60cm. Wall fixings included.'),
('Bergamot Reed Diffuser',     'Fragrance', 2199,  2800,  '',        '🌿', 4.6, '60-day bergamot, white tea, and musk fragrance in amber glass.',            '200ml. ~60 days. 8 rattan reeds included.'),
('Travertine Bookends',        'Decor',     5499,  6800,  'New',     '📚', 4.5, 'Solid travertine bookends with sculptural half-moon silhouettes.',          'H: 20cm. Weight: 1.1kg per piece.'),
('Velvet Dining Chair',        'Textiles',  18999, 22000, 'Popular', '🪑', 4.8, 'Deep-tufted dusty-rose velvet chair with solid oak tapered legs.',          'Seat H: 47cm. Total H: 88cm. Max load: 120kg.'),
('Antique Brass Tray Set',     'Serveware', 3799,  4500,  '',        '✨', 4.6, 'Nested set of three antiqued-brass trays — perfect for any display.',       'Sizes: 30cm, 22cm, 15cm.'),
('Japanese Incense Box',       'Fragrance', 1299,  1600,  'Sale',    '🎋', 4.7, '5 premium Japanese incense fragrances with cedar incense holder.',          '10 sticks × 5 scents. Burn: 25 min/stick.'),
('Wabi-Sabi Table Lamp',       'Lighting',  7299,  9000,  'New',     '🔆', 4.8, 'Hand-thrown stoneware base in earth-glaze with natural linen shade.',       'Base H: 30cm. Shade dia: 25cm. E27 max 60W.'),
('Handwoven Wall Tapestry',    'Textiles',  9499,  12000, 'Popular', '🖼️',4.7, 'Hand-knotted macramé tapestry by Rajasthan artisans. Earthy tones.',        'W: 90cm, H: 130cm. Natural cotton.'),
('Obsidian Fruit Bowl',        'Serveware', 6999,  8500,  '',        '🍇', 4.6, 'Sculptural matte-black obsidian stone bowl — a dramatic centrepiece.',      'Dia: 32cm. H: 9cm. Weight: 2.4kg.'),
('Rose Quartz Bookmarks (×3)', 'Decor',     799,   1000,  'Sale',    '💎', 4.4, 'Polished rose quartz bookmarks with gold tassel. For book lovers.',         'L: 15cm each. Velvet pouch included.'),
('Oud Noir Luxury Candle',     'Fragrance', 4599,  5800,  'New',     '🖤', 4.9, 'Signature 120-hour candle in reusable black matte vessel. Deep oud, amber, rose.', 'Weight: 500g. Burn: ~120 hrs. Lead-free wick.')
ON CONFLICT DO NOTHING;

-- ── 7. HELPFUL VIEWS ─────────────────────────────────
-- Orders overview for admin
CREATE OR REPLACE VIEW orders_summary AS
SELECT
  order_id,
  user_name,
  user_email,
  total_amount,
  status,
  payment_method,
  razorpay_payment_id,
  created_at
FROM orders
ORDER BY created_at DESC;

-- Contact messages unread count
CREATE OR REPLACE VIEW unread_messages AS
SELECT COUNT(*) AS unread_count FROM contact_messages WHERE is_read = FALSE;

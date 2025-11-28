-- Sample Products for Christmas Gift Platform
-- Run this after migrations.sql to populate with sample data

-- Toys Category
INSERT INTO products (name, description, price, image_url, category, stock_count) VALUES
('Teddy Bear Deluxe', 'Soft and cuddly premium teddy bear, perfect for all ages. Made with hypoallergenic materials.', 29.99, 'https://images.unsplash.com/photo-1551361415-69c87624334f?w=500', 'toys', 50),
('Building Blocks Set', 'Creative 500-piece building blocks set. Encourages imagination and motor skills development.', 49.99, 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500', 'toys', 30),
('Remote Control Car', 'High-speed RC car with rechargeable battery. Reaches speeds up to 20mph!', 79.99, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500', 'toys', 25),
('Puzzle Collection', 'Set of 3 beautiful jigsaw puzzles (1000 pieces each). Winter wonderland themes.', 34.99, 'https://images.unsplash.com/photo-1584466536852-e0dc3c02ed29?w=500', 'toys', 40);

-- Books Category
INSERT INTO products (name, description, price, image_url, category, stock_count) VALUES
('Christmas Carol Collection', 'Beautiful hardcover anthology of classic Christmas stories and carols.', 24.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500', 'books', 60),
('Winter Cookbook', 'Delicious holiday recipes from around the world. Over 200 festive dishes to try.', 32.99, 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500', 'books', 45),
('Fantasy Novel Box Set', 'Epic fantasy trilogy in beautiful collector''s edition. Perfect for winter reading.', 54.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500', 'books', 35),
('Kids Activity Book', 'Fun-filled activity book with puzzles, games, and crafts for ages 6-12.', 18.99, 'https://images.unsplash.com/photo-1509266272358-7701da638078?w=500', 'books', 55);

-- Electronics Category
INSERT INTO products (name, description, price, image_url, category, stock_count) VALUES
('Wireless Headphones', 'Premium noise-canceling wireless headphones. 30-hour battery life.', 149.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 'electronics', 40),
('Smart Watch', 'Fitness tracking smartwatch with heart rate monitor and GPS. Water-resistant.', 199.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 'electronics', 28),
('Bluetooth Speaker', 'Portable waterproof speaker with amazing sound quality. 12-hour playtime.', 89.99, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', 'electronics', 50),
('E-Reader', 'Glare-free display e-reader with adjustable warm light. Stores thousands of books.', 129.99, 'https://images.unsplash.com/photo-1592503254549-d83d24a4dfab?w=500', 'electronics', 32);

-- Clothing Category
INSERT INTO products (name, description, price, image_url, category, stock_count) VALUES
('Cozy Winter Scarf', 'Luxuriously soft cashmere blend scarf in festive red. One size fits all.', 39.99, 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500', 'clothing', 70),
('Christmas Sweater', 'Ugly Christmas sweater with light-up features! Available in multiple sizes.', 44.99, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500', 'clothing', 45),
('Warm Mittens Set', 'Hand-knitted wool mittens. Includes matching hat. Perfect winter gift.', 29.99, 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=500', 'clothing', 55),
('Fuzzy Slipper Socks', 'Ultra-comfortable non-slip slipper socks. Keeps feet warm all winter long.', 19.99, 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=500', 'clothing', 80);

-- Home Category
INSERT INTO products (name, description, price, image_url, category, stock_count) VALUES
('Scented Candle Set', 'Set of 6 festive scented candles: cinnamon, pine, vanilla, peppermint, and more.', 36.99, 'https://images.unsplash.com/photo-1602874801006-e24246b7c215?w=500', 'home', 65),
('Christmas Wreath', 'Handcrafted evergreen wreath with red berries and pinecones. 24-inch diameter.', 54.99, 'https://images.unsplash.com/photo-1544161513-0179fe746531?w=500', 'home', 38),
('Throw Blanket', 'Plush fleece throw blanket with snowflake pattern. Machine washable.', 42.99, 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500', 'home', 50),
('String Lights Set', 'Warm white LED string lights, 50ft. Indoor/outdoor use. Energy efficient.', 27.99, 'https://images.unsplash.com/photo-1576588734604-0efbc1c86113?w=500', 'home', 75);

-- Food Category
INSERT INTO products (name, description, price, image_url, category, stock_count) VALUES
('Gourmet Chocolate Box', 'Assorted premium chocolates in festive packaging. 24-piece collection.', 44.99, 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=500', 'food', 90),
('Hot Cocoa Gift Set', 'Deluxe hot chocolate set with gourmet cocoa, marshmallows, and festive mug.', 32.99, 'https://images.unsplash.com/photo-1578374173703-b47ca2e55fe9?w=500', 'food', 70),
('Cookie Variety Pack', 'Freshly baked holiday cookies. Includes gingerbread, sugar cookies, and more.', 28.99, 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500', 'food', 60),
('Tea Collection Gift', 'Premium tea gift set with 12 festive flavors and elegant presentation box.', 38.99, 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500', 'food', 55);


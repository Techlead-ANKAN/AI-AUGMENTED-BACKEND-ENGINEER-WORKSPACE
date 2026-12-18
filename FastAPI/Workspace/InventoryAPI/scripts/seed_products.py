from app.database import SessionLocal
from app.models.product import Product
from app.schemas.product import ProductCreate


# Format:
# (name, description, price, quantity, category)

products = [

    # ---------------- ELECTRONICS ----------------

    ("5G Smartphone", "6.7-inch AMOLED display, 8GB RAM, 128GB storage",
     24999, 25, "Electronics"),

    ("Wireless Headphones", "Bluetooth over-ear headphones with noise cancellation",
     3499, 40, "Electronics"),

    ("Smartwatch", "AMOLED smartwatch with GPS and fitness tracking",
     4999, 15, "Electronics"),

    ("4K Smart TV", "55-inch UHD smart television with HDR support",
     42999, 8, "Electronics"),

    ("Digital Camera", "24MP mirrorless camera with interchangeable lens",
     54999, 0, "Electronics"),


    # ---------------- COMPUTER ACCESSORIES ----------------

    ("Mechanical Keyboard", "RGB backlit mechanical keyboard with brown switches",
     3499, 30, "Computer Accessories"),

    ("Gaming Mouse", "Programmable wired mouse with adjustable DPI",
     1499, 50, "Computer Accessories"),

    ("Gaming Monitor", "27-inch QHD monitor with 180Hz refresh rate",
     19999, 12, "Computer Accessories"),

    ("Portable SSD", "1TB USB-C external solid-state drive",
     6999, 20, "Computer Accessories"),

    ("USB-C Hub", "7-in-1 USB-C hub with HDMI and USB ports",
     1999, 0, "Computer Accessories"),


    # ---------------- FURNITURE ----------------

    ("Office Chair", "Ergonomic mesh chair with adjustable lumbar support",
     7999, 14, "Furniture"),

    ("Computer Desk", "120cm wooden workstation with cable management",
     6499, 10, "Furniture"),

    ("Bookshelf", "Five-tier engineered wood storage bookshelf",
     3999, 18, "Furniture"),

    ("Sofa", "Three-seater fabric sofa with cushioned armrests",
     24999, 5, "Furniture"),

    ("Coffee Table", "Compact wooden coffee table with storage shelf",
     4999, 0, "Furniture"),


    # ---------------- HOME APPLIANCES ----------------

    ("Air Conditioner", "1.5-ton inverter split air conditioner",
     36999, 8, "Home Appliances"),

    ("Refrigerator", "260-litre frost-free double-door refrigerator",
     27999, 12, "Home Appliances"),

    ("Washing Machine", "7kg fully automatic front-load washing machine",
     28999, 6, "Home Appliances"),

    ("Microwave Oven", "25-litre convection microwave oven",
     12999, 15, "Home Appliances"),

    ("Vacuum Cleaner", "1200W bagless vacuum cleaner with HEPA filter",
     5999, 0, "Home Appliances"),


    # ---------------- CLOTHING ----------------

    ("Cotton T-Shirt", "Regular-fit breathable cotton T-shirt",
     599, 100, "Clothing"),

    ("Denim Jeans", "Slim-fit stretchable blue denim jeans",
     1499, 60, "Clothing"),

    ("Hoodie", "Fleece-lined full-sleeve pullover hoodie",
     1299, 35, "Clothing"),

    ("Formal Shirt", "Slim-fit solid cotton formal shirt",
     999, 45, "Clothing"),

    ("Running Shoes", "Lightweight athletic shoes with cushioned sole",
     2999, 0, "Clothing"),


    # ---------------- SPORTS & FITNESS ----------------

    ("Dumbbell Set", "Pair of 5kg rubber-coated dumbbells",
     1999, 25, "Sports & Fitness"),

    ("Yoga Mat", "6mm anti-slip exercise and yoga mat",
     799, 50, "Sports & Fitness"),

    ("Resistance Bands", "Five-piece resistance band training set",
     999, 35, "Sports & Fitness"),

    ("Adjustable Gym Bench", "Multi-position strength training bench",
     7499, 10, "Sports & Fitness"),

    ("Exercise Bike", "Indoor stationary cycle with adjustable resistance",
     15999, 0, "Sports & Fitness"),


    # ---------------- BOOKS ----------------

    ("Python Programming Guide", "Beginner guide to Python fundamentals and OOP",
     699, 40, "Books"),

    ("Backend Development Handbook", "Practical guide to APIs and server architecture",
     899, 25, "Books"),

    ("Database Systems Guide", "Introduction to relational databases and SQL",
     799, 30, "Books"),

    ("System Design Handbook", "Introduction to scalable software architecture",
     1299, 20, "Books"),

    ("Data Structures Workbook", "Programming exercises with algorithms and solutions",
     599, 0, "Books"),


    # ---------------- STATIONERY ----------------

    ("A4 Notebook", "200-page ruled hardcover notebook",
     149, 120, "Stationery"),

    ("Ballpoint Pen Set", "Pack of 10 blue ballpoint pens",
     99, 150, "Stationery"),

    ("Highlighter Set", "Six-colour fluorescent highlighter set",
     249, 60, "Stationery"),

    ("Desk Organizer", "Multi-compartment desktop stationery holder",
     499, 30, "Stationery"),

    ("Scientific Calculator", "240-function scientific calculator",
     999, 0, "Stationery"),


    # ---------------- KITCHENWARE ----------------

    ("Non-Stick Frying Pan", "28cm non-stick frying pan with insulated handle",
     1299, 35, "Kitchenware"),

    ("Pressure Cooker", "5-litre stainless steel pressure cooker",
     2499, 20, "Kitchenware"),

    ("Water Bottle", "1-litre insulated stainless steel bottle",
     799, 45, "Kitchenware"),

    ("Kitchen Knife Set", "Five-piece stainless steel kitchen knife set",
     1499, 18, "Kitchenware"),

    ("Electric Kettle", "1.5-litre electric kettle with automatic shutoff",
     999, 0, "Kitchenware"),


    # ---------------- PERSONAL CARE ----------------

    ("Electric Toothbrush", "Rechargeable toothbrush with multiple brushing modes",
     1999, 25, "Personal Care"),

    ("Hair Dryer", "1800W hair dryer with adjustable heat settings",
     1499, 20, "Personal Care"),

    ("Beard Trimmer", "Rechargeable cordless trimmer with adjustable comb",
     1299, 30, "Personal Care"),

    ("Face Wash", "100ml gentle daily facial cleanser",
     299, 80, "Personal Care"),

    ("Hair Straightener", "Ceramic plate straightener with temperature control",
     2199, 0, "Personal Care")
]


def seed_products():

    # Create a database session
    db = SessionLocal()

    try:

        # Retrieve existing product names to prevent duplicate inserts
        existing_names = {
            name for (name,) in db.query(Product.name).all()
        }

        new_products = []

        for name, description, price, quantity, category in products:

            # Skip products that already exist
            if name in existing_names:
                continue

            # Validate the sample data using our Pydantic schema
            product_data = ProductCreate(
                name=name,
                description=description,
                price=price,
                quantity=quantity,
                category=category,
                is_available=quantity > 0
            )

            # Convert validated data into a SQLAlchemy ORM object
            db_product = Product(**product_data.model_dump())

            new_products.append(db_product)
            existing_names.add(name)

        # Register all new products for insertion
        db.add_all(new_products)

        # Save all products in a single transaction
        db.commit()

        print(f"Successfully inserted {len(new_products)} products!")

    except Exception as error:

        # Cancel uncommitted changes if an error occurs
        db.rollback()
        print(f"Seeding failed: {error}")
        raise

    finally:

        # Release database session resources
        db.close()


# Execute seeding only when this script is run directly
if __name__ == "__main__":
    seed_products()
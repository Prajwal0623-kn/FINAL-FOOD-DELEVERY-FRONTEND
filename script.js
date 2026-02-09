// ===================================
// FoodieExpress - Food Delivery App
// JavaScript Application Logic
// ===================================

// ===================================
// Restaurant Data
// ===================================
const restaurants = [
    {
        id: 1,
        name: "Pizza Paradise",
        cuisine: "Italian, Pizza, Fast Food",
        rating: 4.5,
        deliveryTime: "25-30 min",
        priceForTwo: 400,
        offer: "50% OFF up to ₹100",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=300&fit=crop",
        categories: ["Pizzas", "Pastas", "Sides", "Beverages"],
        menu: [
            { id: 101, name: "Margherita Pizza", price: 249, desc: "Classic delight with 100% real mozzarella cheese on our signature pan crust", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=300&fit=crop", veg: true, category: "Pizzas", bestseller: true },
            { id: 102, name: "Pepperoni Pizza", price: 349, desc: "Loaded with spicy pepperoni, mozzarella cheese and our signature sauce", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=300&fit=crop", veg: false, category: "Pizzas", bestseller: true },
            { id: 103, name: "Farmhouse Pizza", price: 299, desc: "Delightful combination of onion, capsicum, tomato, mushroom on our cheesy base", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop", veg: true, category: "Pizzas" },
            { id: 104, name: "BBQ Chicken Pizza", price: 399, desc: "Tender chicken with BBQ sauce, onions and fresh herbs", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300&h=300&fit=crop", veg: false, category: "Pizzas" },
            { id: 105, name: "Creamy Alfredo Pasta", price: 229, desc: "Penne pasta in creamy alfredo sauce with herbs", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop", veg: true, category: "Pastas" },
            { id: 106, name: "Spicy Arrabbiata", price: 249, desc: "Penne in spicy tomato sauce with olives and basil", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=300&h=300&fit=crop", veg: true, category: "Pastas" },
            { id: 107, name: "Garlic Bread", price: 99, desc: "Freshly baked bread with garlic butter and herbs", image: "https://images.unsplash.com/photo-1619531040576-f9416740661b?w=300&h=300&fit=crop", veg: true, category: "Sides" },
            { id: 108, name: "Cheesy Fries", price: 129, desc: "Crispy fries topped with melted cheese and jalapeños", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&h=300&fit=crop", veg: true, category: "Sides" },
            { id: 109, name: "Cold Coffee", price: 89, desc: "Creamy cold coffee with ice cream", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=300&fit=crop", veg: true, category: "Beverages" },
            { id: 110, name: "Mojito", price: 79, desc: "Refreshing mint lemonade with ice", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=300&h=300&fit=crop", veg: true, category: "Beverages" }
        ]
    },
    {
        id: 2,
        name: "Biryani Blues",
        cuisine: "Biryani, North Indian, Mughlai",
        rating: 4.3,
        deliveryTime: "30-35 min",
        priceForTwo: 500,
        offer: "FREE Delivery",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&h=300&fit=crop",
        categories: ["Biryanis", "Starters", "Breads", "Desserts"],
        menu: [
            { id: 201, name: "Hyderabadi Chicken Biryani", price: 299, desc: "Aromatic basmati rice layered with tender chicken and secret spices", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=300&fit=crop", veg: false, category: "Biryanis", bestseller: true },
            { id: 202, name: "Mutton Dum Biryani", price: 399, desc: "Slow-cooked mutton with fragrant basmati rice and traditional spices", image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=300&h=300&fit=crop", veg: false, category: "Biryanis" },
            { id: 203, name: "Paneer Biryani", price: 249, desc: "Cottage cheese cubes with aromatic rice and vegetables", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=300&h=300&fit=crop", veg: true, category: "Biryanis" },
            { id: 204, name: "Chicken 65", price: 229, desc: "Crispy fried chicken with South Indian spices", image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=300&h=300&fit=crop", veg: false, category: "Starters", bestseller: true },
            { id: 205, name: "Paneer Tikka", price: 199, desc: "Grilled cottage cheese marinated in spices", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=300&fit=crop", veg: true, category: "Starters" },
            { id: 206, name: "Butter Naan", price: 49, desc: "Soft leavened bread brushed with butter", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=300&fit=crop", veg: true, category: "Breads" },
            { id: 207, name: "Garlic Naan", price: 59, desc: "Naan topped with fresh garlic and coriander", image: "https://images.unsplash.com/photo-1633945274405-b1c7c6d46ad6?w=300&h=300&fit=crop", veg: true, category: "Breads" },
            { id: 208, name: "Gulab Jamun", price: 79, desc: "Soft milk dumplings soaked in rose-flavored syrup", image: "https://images.unsplash.com/photo-1666190094711-1f1c7d2a2b2e?w=300&h=300&fit=crop", veg: true, category: "Desserts" }
        ]
    },
    {
        id: 3,
        name: "Burger Barn",
        cuisine: "American, Burgers, Fast Food",
        rating: 4.1,
        deliveryTime: "20-25 min",
        priceForTwo: 350,
        offer: "20% OFF on orders above ₹299",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=300&fit=crop",
        categories: ["Burgers", "Wraps", "Sides", "Beverages"],
        menu: [
            { id: 301, name: "Classic Cheese Burger", price: 149, desc: "Juicy beef patty with melted cheese, lettuce, tomato and special sauce", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop", veg: false, category: "Burgers", bestseller: true },
            { id: 302, name: "Veggie Delight Burger", price: 129, desc: "Crispy veg patty with fresh vegetables and mayo", image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=300&h=300&fit=crop", veg: true, category: "Burgers" },
            { id: 303, name: "Double Decker Burger", price: 249, desc: "Two patties stacked with double cheese and bacon", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&h=300&fit=crop", veg: false, category: "Burgers" },
            { id: 304, name: "Spicy Chicken Burger", price: 179, desc: "Crispy chicken with spicy mayo and jalapeños", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=300&h=300&fit=crop", veg: false, category: "Burgers" },
            { id: 305, name: "Chicken Wrap", price: 159, desc: "Grilled chicken wrapped in tortilla with veggies", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=300&fit=crop", veg: false, category: "Wraps" },
            { id: 306, name: "Paneer Wrap", price: 139, desc: "Spiced paneer with veggies in a soft wrap", image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=300&h=300&fit=crop", veg: true, category: "Wraps" },
            { id: 307, name: "French Fries", price: 89, desc: "Crispy golden fries with ketchup", image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300&h=300&fit=crop", veg: true, category: "Sides" },
            { id: 308, name: "Onion Rings", price: 99, desc: "Crispy battered onion rings", image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=300&h=300&fit=crop", veg: true, category: "Sides" },
            { id: 309, name: "Chocolate Shake", price: 119, desc: "Rich and creamy chocolate milkshake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=300&fit=crop", veg: true, category: "Beverages" }
        ]
    },
    {
        id: 4,
        name: "Dragon Wok",
        cuisine: "Chinese, Asian, Thai",
        rating: 4.4,
        deliveryTime: "25-30 min",
        priceForTwo: 450,
        offer: "40% OFF up to ₹80",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&h=300&fit=crop",
        categories: ["Starters", "Main Course", "Noodles", "Rice"],
        menu: [
            { id: 401, name: "Chilli Chicken", price: 249, desc: "Crispy chicken tossed in spicy chilli sauce", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300&h=300&fit=crop", veg: false, category: "Starters", bestseller: true },
            { id: 402, name: "Paneer Chilli", price: 219, desc: "Cottage cheese cubes in Indo-Chinese chilli sauce", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=300&fit=crop", veg: true, category: "Starters" },
            { id: 403, name: "Spring Rolls", price: 149, desc: "Crispy rolls stuffed with vegetables", image: "https://images.unsplash.com/photo-1548507200-e587b5a8c6cb?w=300&h=300&fit=crop", veg: true, category: "Starters" },
            { id: 404, name: "Kung Pao Chicken", price: 299, desc: "Diced chicken with peanuts in spicy sauce", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300&h=300&fit=crop", veg: false, category: "Main Course" },
            { id: 405, name: "Hakka Noodles", price: 179, desc: "Stir-fried noodles with vegetables", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=300&fit=crop", veg: true, category: "Noodles", bestseller: true },
            { id: 406, name: "Chicken Noodles", price: 219, desc: "Hakka noodles with shredded chicken", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=300&fit=crop", veg: false, category: "Noodles" },
            { id: 407, name: "Veg Fried Rice", price: 169, desc: "Wok-tossed rice with mixed vegetables", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=300&fit=crop", veg: true, category: "Rice" },
            { id: 408, name: "Chicken Fried Rice", price: 199, desc: "Aromatic fried rice with chicken pieces", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=300&fit=crop", veg: false, category: "Rice" }
        ]
    },
    {
        id: 5,
        name: "Dosa Hub",
        cuisine: "South Indian, Dosa, Idli",
        rating: 4.6,
        deliveryTime: "20-25 min",
        priceForTwo: 300,
        offer: "FREE filter coffee on order above ₹200",
        image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=500&h=300&fit=crop",
        categories: ["Dosas", "Idli & Vada", "Uttapam", "Beverages"],
        menu: [
            { id: 501, name: "Masala Dosa", price: 99, desc: "Crispy crepe filled with spiced potato masala", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=300&h=300&fit=crop", veg: true, category: "Dosas", bestseller: true },
            { id: 502, name: "Mysore Masala Dosa", price: 119, desc: "Dosa with spicy red chutney and potato filling", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=300&h=300&fit=crop", veg: true, category: "Dosas" },
            { id: 503, name: "Cheese Dosa", price: 139, desc: "Crispy dosa loaded with melted cheese", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&h=300&fit=crop", veg: true, category: "Dosas" },
            { id: 504, name: "Rava Dosa", price: 109, desc: "Thin crispy dosa made with semolina", image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=300&h=300&fit=crop", veg: true, category: "Dosas" },
            { id: 505, name: "Idli Sambar", price: 69, desc: "Soft steamed rice cakes with sambar", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&h=300&fit=crop", veg: true, category: "Idli & Vada", bestseller: true },
            { id: 506, name: "Medu Vada", price: 79, desc: "Crispy fried lentil donuts with chutney", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=300&fit=crop", veg: true, category: "Idli & Vada" },
            { id: 507, name: "Onion Uttapam", price: 99, desc: "Thick rice pancake topped with onions", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=300&h=300&fit=crop", veg: true, category: "Uttapam" },
            { id: 508, name: "Filter Coffee", price: 39, desc: "Traditional South Indian filter coffee", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&h=300&fit=crop", veg: true, category: "Beverages" }
        ]
    },
    {
        id: 6,
        name: "Tandoori Nights",
        cuisine: "North Indian, Tandoor, Punjabi",
        rating: 4.2,
        deliveryTime: "35-40 min",
        priceForTwo: 600,
        offer: "30% OFF on selected items",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&h=300&fit=crop",
        categories: ["Starters", "Main Course", "Breads", "Rice"],
        menu: [
            { id: 601, name: "Tandoori Chicken", price: 349, desc: "Whole chicken marinated and roasted in tandoor", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&h=300&fit=crop", veg: false, category: "Starters", bestseller: true },
            { id: 602, name: "Seekh Kebab", price: 279, desc: "Minced meat skewers grilled to perfection", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300&h=300&fit=crop", veg: false, category: "Starters" },
            { id: 603, name: "Paneer Malai Tikka", price: 229, desc: "Creamy marinated cottage cheese grilled", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=300&fit=crop", veg: true, category: "Starters" },
            { id: 604, name: "Butter Chicken", price: 329, desc: "Tender chicken in rich tomato butter gravy", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=300&fit=crop", veg: false, category: "Main Course", bestseller: true },
            { id: 605, name: "Dal Makhani", price: 199, desc: "Black lentils slow-cooked in butter and cream", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=300&fit=crop", veg: true, category: "Main Course" },
            { id: 606, name: "Paneer Butter Masala", price: 249, desc: "Cottage cheese in creamy tomato gravy", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=300&fit=crop", veg: true, category: "Main Course" },
            { id: 607, name: "Rumali Roti", price: 39, desc: "Paper-thin handkerchief bread", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=300&fit=crop", veg: true, category: "Breads" },
            { id: 608, name: "Jeera Rice", price: 129, desc: "Basmati rice tempered with cumin", image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=300&h=300&fit=crop", veg: true, category: "Rice" }
        ]
    },
    {
        id: 7,
        name: "Sweet Tooth",
        cuisine: "Desserts, Ice Cream, Bakery",
        rating: 4.7,
        deliveryTime: "15-20 min",
        priceForTwo: 250,
        offer: "Buy 1 Get 1 FREE on Ice Creams",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&h=300&fit=crop",
        categories: ["Ice Creams", "Cakes", "Pastries", "Waffles"],
        menu: [
            { id: 701, name: "Belgian Chocolate Ice Cream", price: 149, desc: "Rich Belgian chocolate ice cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&h=300&fit=crop", veg: true, category: "Ice Creams", bestseller: true },
            { id: 702, name: "Strawberry Cheesecake Ice Cream", price: 159, desc: "Creamy strawberry with cheesecake chunks", image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=300&h=300&fit=crop", veg: true, category: "Ice Creams" },
            { id: 703, name: "Butterscotch Ice Cream", price: 129, desc: "Classic butterscotch with crunchy bits", image: "https://images.unsplash.com/photo-1570197571499-166b36435cf7?w=300&h=300&fit=crop", veg: true, category: "Ice Creams" },
            { id: 704, name: "Red Velvet Cake", price: 349, desc: "Classic red velvet with cream cheese frosting", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=300&h=300&fit=crop", veg: true, category: "Cakes" },
            { id: 705, name: "Chocolate Truffle Cake", price: 399, desc: "Rich chocolate layers with ganache", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop", veg: true, category: "Cakes", bestseller: true },
            { id: 706, name: "Blueberry Cheesecake", price: 179, desc: "New York style cheesecake with blueberry", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&h=300&fit=crop", veg: true, category: "Pastries" },
            { id: 707, name: "Chocolate Eclair", price: 89, desc: "Cream-filled pastry with chocolate glaze", image: "https://images.unsplash.com/photo-1626803775151-61d756612f97?w=300&h=300&fit=crop", veg: true, category: "Pastries" },
            { id: 708, name: "Belgian Waffle", price: 199, desc: "Crispy waffle with ice cream and toppings", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=300&h=300&fit=crop", veg: true, category: "Waffles" }
        ]
    },
    {
        id: 8,
        name: "Roll Junction",
        cuisine: "Rolls, Wraps, Street Food",
        rating: 4.0,
        deliveryTime: "15-20 min",
        priceForTwo: 200,
        offer: "10% OFF on first order",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&h=300&fit=crop",
        categories: ["Egg Rolls", "Chicken Rolls", "Paneer Rolls", "Combo"],
        menu: [
            { id: 801, name: "Egg Roll", price: 79, desc: "Classic street-style egg roll with onions", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=300&fit=crop", veg: false, category: "Egg Rolls", bestseller: true },
            { id: 802, name: "Double Egg Roll", price: 99, desc: "Extra egg for the extra hungry", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=300&fit=crop", veg: false, category: "Egg Rolls" },
            { id: 803, name: "Chicken Tikka Roll", price: 139, desc: "Grilled chicken tikka wrapped in paratha", image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=300&h=300&fit=crop", veg: false, category: "Chicken Rolls", bestseller: true },
            { id: 804, name: "Chicken Seekh Roll", price: 129, desc: "Juicy seekh kebab in fresh paratha", image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=300&h=300&fit=crop", veg: false, category: "Chicken Rolls" },
            { id: 805, name: "Paneer Tikka Roll", price: 119, desc: "Grilled paneer with mint chutney", image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=300&h=300&fit=crop", veg: true, category: "Paneer Rolls" },
            { id: 806, name: "Paneer Bhurji Roll", price: 109, desc: "Scrambled spiced paneer wrapped in paratha", image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=300&h=300&fit=crop", veg: true, category: "Paneer Rolls" },
            { id: 807, name: "Roll Combo (2+Drink)", price: 199, desc: "Any 2 rolls with a cold drink", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=300&fit=crop", veg: false, category: "Combo" }
        ]
    },
    {
        id: 9,
        name: "Sushi Master",
        cuisine: "Japanese, Sushi, Asian",
        rating: 4.5,
        deliveryTime: "35-40 min",
        priceForTwo: 800,
        offer: "15% OFF on orders above ₹500",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&h=300&fit=crop",
        categories: ["Maki Rolls", "Nigiri", "Ramen", "Appetizers"],
        menu: [
            { id: 901, name: "California Roll", price: 349, desc: "Crab, avocado, cucumber wrapped in rice", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=300&fit=crop", veg: false, category: "Maki Rolls", bestseller: true },
            { id: 902, name: "Salmon Roll", price: 399, desc: "Fresh salmon with cream cheese", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=300&h=300&fit=crop", veg: false, category: "Maki Rolls" },
            { id: 903, name: "Veg Dragon Roll", price: 299, desc: "Avocado, cucumber, asparagus roll", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=300&fit=crop", veg: true, category: "Maki Rolls" },
            { id: 904, name: "Salmon Nigiri", price: 199, desc: "Fresh salmon slice over seasoned rice", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=300&h=300&fit=crop", veg: false, category: "Nigiri" },
            { id: 905, name: "Tuna Nigiri", price: 229, desc: "Premium tuna over seasoned rice", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=300&h=300&fit=crop", veg: false, category: "Nigiri" },
            { id: 906, name: "Tonkotsu Ramen", price: 449, desc: "Rich pork bone broth with noodles", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=300&fit=crop", veg: false, category: "Ramen", bestseller: true },
            { id: 907, name: "Vegetable Ramen", price: 349, desc: "Miso broth with vegetables and tofu", image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=300&h=300&fit=crop", veg: true, category: "Ramen" },
            { id: 908, name: "Edamame", price: 149, desc: "Steamed soybean pods with sea salt", image: "https://images.unsplash.com/photo-1564894809611-1742fc40ed80?w=300&h=300&fit=crop", veg: true, category: "Appetizers" }
        ]
    },
    {
        id: 10,
        name: "Healthy Bites",
        cuisine: "Healthy, Salads, Smoothies",
        rating: 4.3,
        deliveryTime: "20-25 min",
        priceForTwo: 400,
        offer: "FREE smoothie on order above ₹399",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop",
        categories: ["Salads", "Bowls", "Smoothies", "Snacks"],
        menu: [
            { id: 1001, name: "Caesar Salad", price: 229, desc: "Romaine lettuce, parmesan, croutons, caesar dressing", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=300&fit=crop", veg: true, category: "Salads", bestseller: true },
            { id: 1002, name: "Greek Salad", price: 199, desc: "Cucumber, tomato, olives, feta cheese", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=300&fit=crop", veg: true, category: "Salads" },
            { id: 1003, name: "Chicken Salad", price: 279, desc: "Grilled chicken with mixed greens", image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=300&h=300&fit=crop", veg: false, category: "Salads" },
            { id: 1004, name: "Buddha Bowl", price: 299, desc: "Quinoa, chickpeas, veggies, tahini dressing", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop", veg: true, category: "Bowls", bestseller: true },
            { id: 1005, name: "Acai Bowl", price: 349, desc: "Acai blend topped with granola and fruits", image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=300&h=300&fit=crop", veg: true, category: "Bowls" },
            { id: 1006, name: "Green Detox Smoothie", price: 179, desc: "Spinach, banana, apple, ginger blend", image: "https://images.unsplash.com/photo-1638176067000-28b8d63d0d43?w=300&h=300&fit=crop", veg: true, category: "Smoothies" },
            { id: 1007, name: "Berry Blast", price: 169, desc: "Mixed berries with yogurt and honey", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=300&h=300&fit=crop", veg: true, category: "Smoothies" },
            { id: 1008, name: "Protein Energy Bites", price: 149, desc: "Oats, peanut butter, dates, chocolate chips", image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=300&h=300&fit=crop", veg: true, category: "Snacks" }
        ]
    }
];

// ===================================
// Application State
// ===================================
let state = {
    currentView: 'landing',
    currentRestaurant: null,
    cart: JSON.parse(localStorage.getItem('foodie_cart')) || [],
    cartRestaurantId: JSON.parse(localStorage.getItem('foodie_cart_restaurant')) || null
};

// ===================================
// DOM Elements
// ===================================
const elements = {
    // Views
    landingPage: document.getElementById('landing-page'),
    restaurantsPage: document.getElementById('restaurants-page'),
    restaurantDetailPage: document.getElementById('restaurant-detail-page'),

    // Header
    header: document.getElementById('header'),
    logo: document.getElementById('logo'),
    cartBtn: document.getElementById('cart-btn'),
    cartCount: document.getElementById('cart-count'),

    // Landing
    orderNowBtn: document.getElementById('order-now-btn'),
    viewAllBtn: document.getElementById('view-all-btn'),
    featuredRestaurants: document.getElementById('featured-restaurants'),
    heroSearchInput: document.getElementById('hero-search-input'),

    // Cuisine Slider
    cuisineTrack: document.getElementById('cuisine-track'),
    cuisinePrev: document.getElementById('cuisine-prev'),
    cuisineNext: document.getElementById('cuisine-next'),

    // Restaurants Page
    restaurantsGrid: document.getElementById('restaurants-grid'),
    searchInput: document.getElementById('search-input'),

    // Restaurant Detail
    restaurantHero: document.getElementById('restaurant-hero'),
    menuCategories: document.getElementById('menu-categories'),
    menuItems: document.getElementById('menu-items'),
    menuSearchInput: document.getElementById('menu-search-input'),

    // Cart
    cartSidebar: document.getElementById('cart-sidebar'),
    cartOverlay: document.getElementById('cart-overlay'),
    cartClose: document.getElementById('cart-close'),
    cartRestaurant: document.getElementById('cart-restaurant'),
    cartItems: document.getElementById('cart-items'),
    cartEmpty: document.getElementById('cart-empty'),
    cartFooter: document.getElementById('cart-footer'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartDelivery: document.getElementById('cart-delivery'),
    cartTaxes: document.getElementById('cart-taxes'),
    cartTotal: document.getElementById('cart-total'),
    checkoutBtn: document.getElementById('checkout-btn'),

    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
};

// ===================================
// Navigation Functions
// ===================================
function showView(viewName) {
    // Hide all views
    elements.landingPage.classList.add('hidden');
    elements.restaurantsPage.classList.add('hidden');
    elements.restaurantDetailPage.classList.add('hidden');

    // Show requested view
    switch (viewName) {
        case 'landing':
            elements.landingPage.classList.remove('hidden');
            window.scrollTo(0, 0);
            break;
        case 'restaurants':
            elements.restaurantsPage.classList.remove('hidden');
            renderRestaurants();
            window.scrollTo(0, 0);
            break;
        case 'restaurant-detail':
            elements.restaurantDetailPage.classList.remove('hidden');
            window.scrollTo(0, 0);
            break;
    }

    state.currentView = viewName;

    // Update history
    const url = viewName === 'landing' ? '/' : `#${viewName}`;
    window.history.pushState({ view: viewName }, '', url);
}

function showRestaurantDetail(restaurantId) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (!restaurant) return;

    state.currentRestaurant = restaurant;
    renderRestaurantDetail(restaurant);
    showView('restaurant-detail');

    window.history.pushState({ view: 'restaurant-detail', restaurantId }, '', `#restaurant/${restaurantId}`);
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        const headerHeight = 72;
        const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: sectionTop, behavior: 'smooth' });
    }
}

// ===================================
// Render Functions
// ===================================
function renderFeaturedRestaurants() {
    const featured = restaurants.slice(0, 4);
    elements.featuredRestaurants.innerHTML = featured.map(r => createRestaurantCard(r)).join('');

    // Add click handlers
    elements.featuredRestaurants.querySelectorAll('.restaurant-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            showRestaurantDetail(id);
        });
    });
}

function renderRestaurants(filter = null, searchTerm = '') {
    let filtered = [...restaurants];

    // Apply filters
    if (filter === 'rating') {
        filtered = filtered.filter(r => r.rating >= 4.0);
    } else if (filter === 'fast-delivery') {
        filtered = filtered.filter(r => parseInt(r.deliveryTime) <= 25);
    } else if (filter === 'offers') {
        filtered = filtered.filter(r => r.offer);
    } else if (filter === 'pure-veg') {
        // Filter restaurants that have veg-only menus or are primarily vegetarian
        filtered = filtered.filter(r => r.menu.every(item => item.veg));
    }

    // Apply search
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(r =>
            r.name.toLowerCase().includes(term) ||
            r.cuisine.toLowerCase().includes(term)
        );
    }

    elements.restaurantsGrid.innerHTML = filtered.map(r => createRestaurantCard(r)).join('');

    // Add click handlers
    elements.restaurantsGrid.querySelectorAll('.restaurant-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            showRestaurantDetail(id);
        });
    });
}

function createRestaurantCard(restaurant) {
    return `
        <div class="restaurant-card" data-id="${restaurant.id}">
            <div class="restaurant-image">
                <img src="${restaurant.image}" alt="${restaurant.name}" loading="lazy">
                ${restaurant.offer ? `<span class="restaurant-offer">${restaurant.offer}</span>` : ''}
            </div>
            <div class="restaurant-info">
                <div class="restaurant-header">
                    <h3 class="restaurant-name">${restaurant.name}</h3>
                    <div class="restaurant-rating">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                        <span>${restaurant.rating}</span>
                    </div>
                </div>
                <p class="restaurant-cuisine">${restaurant.cuisine}</p>
                <div class="restaurant-meta">
                    <span>${restaurant.deliveryTime}</span>
                    <span>₹${restaurant.priceForTwo} for two</span>
                </div>
            </div>
        </div>
    `;
}

function renderRestaurantDetail(restaurant) {
    // Render hero
    elements.restaurantHero.innerHTML = `
        <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-hero-image">
        <div class="restaurant-hero-overlay">
            <h1 class="restaurant-hero-name">${restaurant.name}</h1>
            <p class="restaurant-hero-cuisine">${restaurant.cuisine}</p>
            <div class="restaurant-hero-meta">
                <span>⭐ ${restaurant.rating}</span>
                <span>🕐 ${restaurant.deliveryTime}</span>
                <span>💰 ₹${restaurant.priceForTwo} for two</span>
            </div>
        </div>
    `;

    // Render categories
    elements.menuCategories.innerHTML = `
        <button class="menu-category-btn active" data-category="all">All</button>
        ${restaurant.categories.map(cat => `
            <button class="menu-category-btn" data-category="${cat}">${cat}</button>
        `).join('')}
    `;

    // Add category click handlers
    elements.menuCategories.querySelectorAll('.menu-category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            elements.menuCategories.querySelectorAll('.menu-category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenuItems(restaurant, btn.dataset.category);
        });
    });

    // Render menu items
    renderMenuItems(restaurant, 'all');
}

function renderMenuItems(restaurant, category = 'all', searchTerm = '') {
    let items = [...restaurant.menu];

    if (category !== 'all') {
        items = items.filter(item => item.category === category);
    }

    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        items = items.filter(item =>
            item.name.toLowerCase().includes(term) ||
            item.desc.toLowerCase().includes(term)
        );
    }

    elements.menuItems.innerHTML = items.map(item => createMenuItem(item, restaurant)).join('');

    // Add button handlers
    elements.menuItems.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const itemId = parseInt(btn.dataset.itemId);
            addToCart(itemId, restaurant);
        });
    });

    // Add quantity control handlers
    elements.menuItems.querySelectorAll('.quantity-controls').forEach(controls => {
        const itemId = parseInt(controls.dataset.itemId);

        controls.querySelector('.qty-minus').addEventListener('click', (e) => {
            e.stopPropagation();
            updateCartQuantity(itemId, -1);
            renderMenuItems(restaurant, category, searchTerm);
        });

        controls.querySelector('.qty-plus').addEventListener('click', (e) => {
            e.stopPropagation();
            updateCartQuantity(itemId, 1);
            renderMenuItems(restaurant, category, searchTerm);
        });
    });
}

function createMenuItem(item, restaurant) {
    const cartItem = state.cart.find(c => c.id === item.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    return `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}" class="menu-item-image" loading="lazy">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <div>
                        <h3 class="menu-item-name">${item.name}</h3>
                        ${item.bestseller ? '<span style="color: #E23744; font-size: 0.75rem; font-weight: 600;">★ Bestseller</span>' : ''}
                    </div>
                    <div class="menu-item-veg ${item.veg ? '' : 'non-veg'}"></div>
                </div>
                <p class="menu-item-price">₹${item.price}</p>
                <p class="menu-item-desc">${item.desc}</p>
                <div class="menu-item-footer">
                    ${quantity > 0 ? `
                        <div class="quantity-controls" data-item-id="${item.id}">
                            <button class="quantity-btn qty-minus">−</button>
                            <span class="quantity-value">${quantity}</span>
                            <button class="quantity-btn qty-plus">+</button>
                        </div>
                    ` : `
                        <button class="add-to-cart-btn" data-item-id="${item.id}" data-restaurant-id="${restaurant.id}">ADD</button>
                    `}
                </div>
            </div>
        </div>
    `;
}

// ===================================
// Cart Functions
// ===================================
function addToCart(itemId, restaurant) {
    // Check if cart has items from different restaurant
    if (state.cartRestaurantId && state.cartRestaurantId !== restaurant.id && state.cart.length > 0) {
        if (confirm('Your cart contains items from another restaurant. Do you want to clear it and add items from this restaurant?')) {
            clearCart();
        } else {
            return;
        }
    }

    const item = restaurant.menu.find(m => m.id === itemId);
    if (!item) return;

    const existingItem = state.cart.find(c => c.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        state.cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1,
            restaurantId: restaurant.id,
            restaurantName: restaurant.name
        });
    }

    state.cartRestaurantId = restaurant.id;
    saveCart();
    updateCartUI();
    showToast(`${item.name} added to cart`);

    // Re-render menu items to show quantity controls
    if (state.currentRestaurant) {
        const activeCategory = elements.menuCategories.querySelector('.menu-category-btn.active');
        renderMenuItems(state.currentRestaurant, activeCategory?.dataset.category || 'all');
    }
}

function updateCartQuantity(itemId, change) {
    const item = state.cart.find(c => c.id === itemId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        state.cart = state.cart.filter(c => c.id !== itemId);
    }

    if (state.cart.length === 0) {
        state.cartRestaurantId = null;
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(itemId) {
    state.cart = state.cart.filter(c => c.id !== itemId);

    if (state.cart.length === 0) {
        state.cartRestaurantId = null;
    }

    saveCart();
    updateCartUI();
    renderCartItems();

    // Re-render menu items if on restaurant detail page
    if (state.currentView === 'restaurant-detail' && state.currentRestaurant) {
        const activeCategory = elements.menuCategories.querySelector('.menu-category-btn.active');
        renderMenuItems(state.currentRestaurant, activeCategory?.dataset.category || 'all');
    }
}

function clearCart() {
    state.cart = [];
    state.cartRestaurantId = null;
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('foodie_cart', JSON.stringify(state.cart));
    localStorage.setItem('foodie_cart_restaurant', JSON.stringify(state.cartRestaurantId));
}

function updateCartUI() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalItems;

    // Show/hide cart elements
    if (state.cart.length > 0) {
        elements.cartEmpty.style.display = 'none';
        elements.cartItems.style.display = 'block';
        elements.cartFooter.classList.add('show');
        elements.cartRestaurant.classList.add('show');

        // Update restaurant name
        const restaurant = restaurants.find(r => r.id === state.cartRestaurantId);
        if (restaurant) {
            elements.cartRestaurant.textContent = `From: ${restaurant.name}`;
        }

        // Calculate totals
        const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const delivery = 40;
        const taxes = Math.round(subtotal * 0.05);
        const total = subtotal + delivery + taxes;

        elements.cartSubtotal.textContent = `₹${subtotal}`;
        elements.cartDelivery.textContent = `₹${delivery}`;
        elements.cartTaxes.textContent = `₹${taxes}`;
        elements.cartTotal.textContent = `₹${total}`;
    } else {
        elements.cartEmpty.style.display = 'flex';
        elements.cartItems.style.display = 'none';
        elements.cartFooter.classList.remove('show');
        elements.cartRestaurant.classList.remove('show');
    }

    renderCartItems();
}

function renderCartItems() {
    elements.cartItems.innerHTML = state.cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">₹${item.price}</p>
            </div>
            <div class="cart-item-controls">
                <span class="cart-item-total">₹${item.price * item.quantity}</span>
                <div class="cart-item-quantity">
                    <button onclick="updateCartQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        </div>
    `).join('');
}

function openCart() {
    elements.cartSidebar.classList.add('open');
    elements.cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    elements.cartSidebar.classList.remove('open');
    elements.cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

// ===================================
// Toast Function
// ===================================
function showToast(message) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');

    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 2500);
}

// ===================================
// Cuisine Slider Functions
// ===================================
function initCuisineSlider() {
    const track = elements.cuisineTrack;
    const prevBtn = elements.cuisinePrev;
    const nextBtn = elements.cuisineNext;

    if (!track || !prevBtn || !nextBtn) return;

    const scrollAmount = 200;

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    // Add click handlers for cuisine cards
    track.querySelectorAll('.cuisine-card').forEach(card => {
        card.addEventListener('click', () => {
            const cuisine = card.dataset.cuisine;
            showView('restaurants');
            // Could filter by cuisine here if needed
        });
    });
}

// ===================================
// Event Listeners
// ===================================
function initEventListeners() {
    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            elements.header.classList.add('scrolled');
        } else {
            elements.header.classList.remove('scrolled');
        }
    });

    // Logo click - go home
    elements.logo.addEventListener('click', (e) => {
        e.preventDefault();
        showView('landing');
    });

    // Nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Check if it's a scroll link
            if (link.classList.contains('nav-scroll')) {
                const href = link.getAttribute('href');

                // If not on landing page, navigate there first
                if (state.currentView !== 'landing') {
                    showView('landing');
                    // Wait for view to load then scroll
                    setTimeout(() => {
                        scrollToSection(href);
                    }, 100);
                } else {
                    scrollToSection(href);
                }
            } else {
                const view = link.dataset.view;
                if (view) {
                    showView(view);
                }
            }
        });
    });

    // Order Now button
    elements.orderNowBtn.addEventListener('click', () => {
        showView('restaurants');
    });

    // View All button
    elements.viewAllBtn.addEventListener('click', () => {
        showView('restaurants');
    });

    // Hero search - navigate to restaurants and search
    if (elements.heroSearchInput) {
        elements.heroSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const searchTerm = e.target.value;
                showView('restaurants');
                if (elements.searchInput) {
                    elements.searchInput.value = searchTerm;
                    renderRestaurants(null, searchTerm);
                }
            }
        });
    }

    // Category cards (if any remain)
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            showView('restaurants');
        });
    });

    // Cart button
    elements.cartBtn.addEventListener('click', () => {
        if (elements.cartSidebar.classList.contains('open')) {
            closeCart();
        } else {
            openCart();
        }
    });

    // Cart close
    elements.cartClose.addEventListener('click', closeCart);
    elements.cartOverlay.addEventListener('click', closeCart);

    // Search input
    if (elements.searchInput) {
        elements.searchInput.addEventListener('input', (e) => {
            renderRestaurants(null, e.target.value);
        });
    }

    // Menu search
    if (elements.menuSearchInput) {
        elements.menuSearchInput.addEventListener('input', (e) => {
            if (state.currentRestaurant) {
                const activeCategory = elements.menuCategories.querySelector('.menu-category-btn.active');
                renderMenuItems(state.currentRestaurant, activeCategory?.dataset.category || 'all', e.target.value);
            }
        });
    }

    // Filter chips
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            renderRestaurants(chip.dataset.filter, elements.searchInput?.value || '');
        });
    });

    // Checkout button
    elements.checkoutBtn.addEventListener('click', () => {
        if (state.cart.length > 0) {
            showToast('Order placed successfully!');
            clearCart();
            closeCart();
        }
    });

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
        if (e.state) {
            if (e.state.view === 'restaurant-detail' && e.state.restaurantId) {
                showRestaurantDetail(e.state.restaurantId);
            } else if (e.state.view) {
                showView(e.state.view);
            }
        } else {
            showView('landing');
        }
    });

    // Handle hash on load
    handleInitialHash();
}

function handleInitialHash() {
    const hash = window.location.hash;

    if (hash.startsWith('#restaurant/')) {
        const id = parseInt(hash.replace('#restaurant/', ''));
        if (id) {
            showRestaurantDetail(id);
            return;
        }
    } else if (hash === '#restaurants') {
        showView('restaurants');
        return;
    }

    // Default to landing
    showView('landing');
}

// ===================================
// Initialize App
// ===================================
function init() {
    // Render featured restaurants on landing page
    renderFeaturedRestaurants();

    // Initialize cuisine slider
    initCuisineSlider();

    // Initialize cart UI
    updateCartUI();

    // Initialize event listeners
    initEventListeners();

    console.log('FoodieExpress initialized!');
}

// Run when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// Make functions available globally for inline handlers
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;

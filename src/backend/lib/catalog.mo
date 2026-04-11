import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/catalog";
import CommonTypes "../types/common";

module {
  public type Product = Types.Product;
  public type ProductFilter = Types.ProductFilter;
  public type ProductId = Types.ProductId;

  public func seedProducts(products : List.List<Product>) {
    if (not products.isEmpty()) { return };

    let samples : [Product] = [
      {
        id = 1;
        name = "Anita Dongre Floral Lehenga Choli";
        description = "Exquisite hand-embroidered lehenga choli with intricate floral motifs. Perfect for weddings and festive occasions. Comes with a dupatta.";
        category = #ethnic;
        brand = "Anita Dongre";
        originalPrice = 7999;
        discountedPrice = 6399;
        discountPercent = 20;
        images = ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600"];
        sizes = ["XS", "S", "M", "L", "XL"];
        colors = ["Red", "Maroon", "Pink"];
        fabric = "Silk";
        ratingAvg = 5;
        ratingCount = 128;
        inStock = true;
      },
      {
        id = 2;
        name = "Biba Printed Cotton Kurti";
        description = "Lightweight cotton kurti with traditional block print design. Ideal for everyday wear and casual outings.";
        category = #kurta;
        brand = "Biba";
        originalPrice = 1299;
        discountedPrice = 999;
        discountPercent = 23;
        images = ["https://images.unsplash.com/photo-1594938298603-c8148c4b4f5b?w=600"];
        sizes = ["XS", "S", "M", "L", "XL", "XXL"];
        colors = ["Blue", "Indigo", "Teal"];
        fabric = "Cotton";
        ratingAvg = 4;
        ratingCount = 342;
        inStock = true;
      },
      {
        id = 3;
        name = "Libas Banarasi Silk Saree";
        description = "Rich Banarasi silk saree with golden zari work and a contrast blouse. A timeless piece for special occasions.";
        category = #saree;
        brand = "Libas";
        originalPrice = 4999;
        discountedPrice = 3999;
        discountPercent = 20;
        images = ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"];
        sizes = ["Free Size"];
        colors = ["Gold", "Red", "Green"];
        fabric = "Banarasi Silk";
        ratingAvg = 5;
        ratingCount = 89;
        inStock = true;
      },
      {
        id = 4;
        name = "W Embroidered Salwar Suit";
        description = "Elegant embroidered salwar suit with kameez, salwar, and dupatta. Perfect for festive occasions and office wear.";
        category = #salwar;
        brand = "W";
        originalPrice = 2499;
        discountedPrice = 1999;
        discountPercent = 20;
        images = ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"];
        sizes = ["S", "M", "L", "XL", "XXL"];
        colors = ["Purple", "Navy", "Mustard"];
        fabric = "Georgette";
        ratingAvg = 4;
        ratingCount = 215;
        inStock = true;
      },
      {
        id = 5;
        name = "Global Desi Sequin Party Dress";
        description = "Dazzling sequin-embellished party dress with a flattering A-line silhouette. Make heads turn at every celebration.";
        category = #partyWear;
        brand = "Global Desi";
        originalPrice = 3499;
        discountedPrice = 2799;
        discountPercent = 20;
        images = ["https://images.unsplash.com/photo-1566479179817-34d5d8b35ddb?w=600"];
        sizes = ["XS", "S", "M", "L"];
        colors = ["Black", "Gold", "Silver"];
        fabric = "Net with Sequins";
        ratingAvg = 4;
        ratingCount = 176;
        inStock = true;
      },
      {
        id = 6;
        name = "FabIndia Chanderi Silk Kurta";
        description = "Handwoven Chanderi silk kurta with delicate thread work. A perfect blend of tradition and elegance.";
        category = #kurta;
        brand = "FabIndia";
        originalPrice = 2199;
        discountedPrice = 1759;
        discountPercent = 20;
        images = ["https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600"];
        sizes = ["XS", "S", "M", "L", "XL"];
        colors = ["Ivory", "Peach", "Sage Green"];
        fabric = "Chanderi Silk";
        ratingAvg = 5;
        ratingCount = 203;
        inStock = true;
      },
      {
        id = 7;
        name = "Sangria Wrap Maxi Dress";
        description = "Flowy wrap-style maxi dress with vibrant tropical print. Great for vacations, brunches and casual gatherings.";
        category = #casual;
        brand = "Sangria";
        originalPrice = 1799;
        discountedPrice = 1259;
        discountPercent = 30;
        images = ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600"];
        sizes = ["XS", "S", "M", "L", "XL"];
        colors = ["Yellow", "Coral", "Sky Blue"];
        fabric = "Rayon";
        ratingAvg = 4;
        ratingCount = 412;
        inStock = true;
      },
      {
        id = 8;
        name = "Manyavar Kanjivaram Silk Saree";
        description = "Traditional Kanjivaram silk saree with rich temple border and paisley motifs. An heirloom-worthy piece.";
        category = #saree;
        brand = "Manyavar";
        originalPrice = 6999;
        discountedPrice = 5599;
        discountPercent = 20;
        images = ["https://images.unsplash.com/photo-1614886200165-a4c6e2bd5078?w=600"];
        sizes = ["Free Size"];
        colors = ["Deep Red", "Royal Blue", "Peacock Green"];
        fabric = "Kanjivaram Silk";
        ratingAvg = 5;
        ratingCount = 67;
        inStock = true;
      },
      {
        id = 9;
        name = "AND Flared Palazzo Set";
        description = "Contemporary palazzo set with a floral short kurta and wide-leg palazzo pants. Chic and comfortable.";
        category = #ethnic;
        brand = "AND";
        originalPrice = 1999;
        discountedPrice = 1499;
        discountPercent = 25;
        images = ["https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?w=600"];
        sizes = ["S", "M", "L", "XL", "XXL"];
        colors = ["Pink", "White", "Lavender"];
        fabric = "Crepe";
        ratingAvg = 4;
        ratingCount = 289;
        inStock = true;
      },
      {
        id = 10;
        name = "Nykaa Fashion Zardozi Lehenga";
        description = "Gorgeous lehenga with intricate zardozi hand embroidery. Comes with a blouse and net dupatta, ideal for weddings.";
        category = #ethnic;
        brand = "Nykaa Fashion";
        originalPrice = 8999;
        discountedPrice = 7199;
        discountPercent = 20;
        images = ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600"];
        sizes = ["S", "M", "L", "XL"];
        colors = ["Magenta", "Teal", "Burgundy"];
        fabric = "Velvet with Net";
        ratingAvg = 5;
        ratingCount = 54;
        inStock = true;
      },
      {
        id = 11;
        name = "Aurelia Chikankari Kurti";
        description = "Classic Lucknowi chikankari kurti with delicate white-on-white embroidery. Elegant and breathable for summer.";
        category = #kurta;
        brand = "Aurelia";
        originalPrice = 1599;
        discountedPrice = 1119;
        discountPercent = 30;
        images = ["https://images.unsplash.com/photo-1594938298603-c8148c4b4f5b?w=600"];
        sizes = ["XS", "S", "M", "L", "XL", "XXL"];
        colors = ["White", "Pastel Pink", "Sky Blue"];
        fabric = "Muslin Cotton";
        ratingAvg = 4;
        ratingCount = 378;
        inStock = true;
      },
      {
        id = 12;
        name = "Rangriti Phulkari Salwar Suit";
        description = "Vibrant Punjabi phulkari embroidery salwar suit with a matching dupatta. Celebratory and festive.";
        category = #salwar;
        brand = "Rangriti";
        originalPrice = 2799;
        discountedPrice = 2099;
        discountPercent = 25;
        images = ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"];
        sizes = ["S", "M", "L", "XL"];
        colors = ["Orange", "Red", "Royal Blue"];
        fabric = "Cotton";
        ratingAvg = 4;
        ratingCount = 193;
        inStock = true;
      },
      {
        id = 13;
        name = "Sassafras Ruffle Hem Midi Dress";
        description = "Trendy ruffle-hem midi dress with a bold floral print. Perfect for parties and festive brunches.";
        category = #partyWear;
        brand = "Sassafras";
        originalPrice = 2299;
        discountedPrice = 1609;
        discountPercent = 30;
        images = ["https://images.unsplash.com/photo-1566479179817-34d5d8b35ddb?w=600"];
        sizes = ["XS", "S", "M", "L"];
        colors = ["Fuchsia", "Orange", "Black"];
        fabric = "Polyester Chiffon";
        ratingAvg = 4;
        ratingCount = 241;
        inStock = true;
      },
      {
        id = 14;
        name = "Zara India Linen Co-ord Set";
        description = "Minimalist linen co-ord set with relaxed-fit trousers and a tie-front top. Effortless style for every day.";
        category = #casual;
        brand = "Zara India";
        originalPrice = 3299;
        discountedPrice = 2639;
        discountPercent = 20;
        images = ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600"];
        sizes = ["XS", "S", "M", "L", "XL"];
        colors = ["Beige", "Olive", "White"];
        fabric = "Linen";
        ratingAvg = 4;
        ratingCount = 157;
        inStock = false;
      },
    ];

    for (p in samples.values()) {
      products.add(p);
    };
  };

  public func getAllProducts(products : List.List<Product>) : [Product] {
    products.toArray();
  };

  public func getProductById(products : List.List<Product>, id : ProductId) : ?Product {
    products.find(func(p) { p.id == id });
  };

  public func searchProducts(products : List.List<Product>, keyword : Text) : [Product] {
    let lower = keyword.toLower();
    products.filter(func(p) {
      p.name.toLower().contains(#text lower) or
      p.brand.toLower().contains(#text lower) or
      p.description.toLower().contains(#text lower)
    }).toArray();
  };

  public func filterProducts(products : List.List<Product>, filter : ProductFilter) : [Product] {
    products.filter(func(p) {
      let categoryMatch = switch (filter.category) {
        case (?cat) { p.category == cat };
        case null { true };
      };
      let minPriceMatch = switch (filter.minPrice) {
        case (?mp) { p.discountedPrice >= mp };
        case null { true };
      };
      let maxPriceMatch = switch (filter.maxPrice) {
        case (?mp) { p.discountedPrice <= mp };
        case null { true };
      };
      let sizeMatch = switch (filter.size) {
        case (?sz) { p.sizes.find(func(s) { s == sz }) != null };
        case null { true };
      };
      let colorMatch = switch (filter.color) {
        case (?col) {
          let lowerCol = col.toLower();
          p.colors.find(func(c) { c.toLower().contains(#text lowerCol) }) != null
        };
        case null { true };
      };
      let ratingMatch = switch (filter.minRating) {
        case (?mr) { p.ratingAvg >= mr };
        case null { true };
      };
      let keywordMatch = switch (filter.keyword) {
        case (?kw) {
          let lower = kw.toLower();
          p.name.toLower().contains(#text lower) or
          p.brand.toLower().contains(#text lower)
        };
        case null { true };
      };
      categoryMatch and minPriceMatch and maxPriceMatch and sizeMatch and colorMatch and ratingMatch and keywordMatch
    }).toArray();
  };

  public func nextId(counter : Nat) : Nat {
    counter + 1;
  };
};

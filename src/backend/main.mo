import List "mo:core/List";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  // Data Types
  type ContactInfo = {
    name : Text;
    emailOrPhone : Text;
    message : Text;
  };

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
  };

  type Category = {
    id : Nat;
    name : Text;
  };

  let contactSubmissions = List.empty<ContactInfo>();

  var productIdCounter = 0;
  var categoryIdCounter = 0;
  let products = List.empty<Product>();
  let categories = List.empty<Category>();

  // Catalog Endpoints
  public query ({ caller }) func getProducts() : async [Product] {
    products.toArray();
  };

  public query ({ caller }) func getCategories() : async [Category] {
    categories.toArray();
  };

  public query ({ caller }) func getProductById(id : Nat) : async Product {
    switch (products.toArray().find(func(p) { p.id == id })) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  // Contact Form Submission
  public shared ({ caller }) func submitContactForm(contact : ContactInfo) : async Bool {
    contactSubmissions.add(contact);
    true;
  };

  // Initialization with Sample Data
  public func initData() : async () {
    // Initialize categories
    let initialCategories = [
      "POOL CLEANING PRODUCTS",
      "POOL CHEMICALS",
      "POOLS AND HOT TUB MATERIALS"
    ];

    for (category in initialCategories.values()) {
      categories.add({
        id = categoryIdCounter;
        name = category;
      });
      categoryIdCounter += 1;
    };

    // Initialize products
    products.add({
      id = productIdCounter;
      name = "Pro Clear";
      description = "Highly effective pool purifying agent.";
      price = 35.95;
      category = "POOL CHEMICALS";
    });
    productIdCounter += 1;

    products.add({
      id = productIdCounter;
      name = "Leisure Time Spa Chemicals Starter Kit";
      description = "Complete kit for spa maintenance and water care.";
      price = 59.99;
      category = "POOL CHEMICALS";
    });
    productIdCounter += 1;

    products.add({
      id = productIdCounter;
      name = "Hayward Sand Filter System";
      description = "Advanced filtration system for crystal-clear pools.";
      price = 249.99;
      category = "POOL CLEANING PRODUCTS";
    });
    productIdCounter += 1;
  };
};

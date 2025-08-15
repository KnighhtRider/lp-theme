// dynamic-script.js
// This script dynamically sets the project details for property.

var projectName = "Provident Deansgate";
var projectLocation = "At IVC Road, Bangalore";
var headingMainPoint = "Total Units : 288<br>Land Parcel : 14 Acres<br>Luxuriant Green Spaces<br>Designed with 25+ Amenities<br>12,000 sq.ft. Clubhouse and 4 Acres<br>Exclusive Community of 288 Families"
var projectType = "Premium 1, 2, 3 & 4 BHK Apartments";
var startingPrice = "₹ 2.1 Cr* Onwards";
var projectOverview = "Elevating luxury living to unparalleled heights, Provident Deansgate embodies the captivating essence of Manchester right in the heart of North Bengaluru. Drawing inspiration from the enchanting allure of the English city, these pioneering residences in Bengaluru harmonise flawlessly designed red brick abodes, vintage-themed lampposts, and an exceptionally designed clubhouse crowned by a majestic clock tower. A mere 15 minutes from Kempegowda International Airport, Provident Deansgate stands amidst the dynamic hub of IT parks and corporations. Spread across sprawling 15 acres of lush greenery, this development comprises meticulously designed 3-BHK Villament-styled homes that seamlessly blend nature with luxury.."


const offersList = [
  "Vastu Compliant residences",
  "Mivan Construction technology",
  "G+28 with podium parking"
];


// Configuration typegraphy
const configurations = [
  {
    type: "1 BHK",
    area: "1900-2200 Sq.Ft.",
    price: "2.1 Cr* Onwards"
  },
  {
    type: "2 BHK",
    area: "On Request",
    price: "On Request"
  },
  {
    type: "3 BHK",
    area: "1936 Sq.ft",
    price: "On Request"
  },
  {
    type: "4 BHK",
    area: "3945 Sq.Ft",
    price: "On Request*"
  }
];



// floor plan
const floorPlanTypes = [
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "4 BHK"
];



const locationTabs = [
  {
    id: "loc-0",
    label: "CONNECTIVITY",
    active: true,
    points: [
      "Yehalanka Railway Station - 30 Minutes",
      "Akash Multispeciality Hospital - 15 Minutes",
      "Prestige Tech Cloud Park - 10 Minutes",
      "Vogue Institute of Art & Design - 23 Minutes",
      "Phoenix Mall of Asia - 35 Minutes",
      "Manyata Tech Park - 37 Minutes",
      "Omega Multispeciality Hospital - 35 Minutes",
      "Shell Technology Center - 30 Minutes"
    ]
  },
  {
    id: "loc-1",
    label: "EDUCATION",
    points: ["School - 1 km", "College - 3 km"]
  },
  {
    id: "loc-2",
    label: "HEALTHCARE",
    points: ["Hospital - 2 km"]
  },
  {
    id: "loc-3",
    label: "TECH PARKS",
    points: ["Tech Park - 0 km"]
  },
  {
    id: "loc-4",
    label: "HOTELS, MALLS & RESORTS",
    points: ["Mall - 5 km", "Hotel - 3 km"]
  }
];



var telNumberTel = "tel:+919901064027";
var telNumber = "+91-9901064027";
var whatsappNolink = "https://api.whatsapp.com/send?phone=919901064027%20&text=Hi! I'm interested in the Provident Deansgate project at IVC Road, Bangalore. Please share more details.";
var whatsappNo = "+91-9901064027"
var channelPartnerRERANumber = "Coming Soon"
var projectRERANumber = "Coming Soon"
var aboutDeveloper = "Provident Housing Limited is a 100% subsidiary of Puravankara Limited, one of India's most trusted and established real estate developers with a legacy spanning over four decades. Founded with a mission to provide premium quality homes at affordable prices, Provident Housing has carved a niche for itself in the mid-income housing segment. Their projects are known for their thoughtful design, superior construction quality, timely delivery, and customer-centric approach. Backed by the robust expertise of the Puravankara Group, Provident has successfully delivered over 20 million square feet across major cities including Bangalore, Hyderabad, Chennai, Coimbatore, and Goa. The company emphasizes transparency, innovation, and sustainability in every project, making them a preferred choice among homebuyers and investors alike. With a strong commitment to excellence and customer satisfaction, Provident Housing continues to redefine affordable luxury through projects like Provident Deansgate. Designed with a global outlook and crafted to match premium lifestyle aspirations, this development is a testament to the brand’s consistent pursuit of quality and value. Provident stands as a symbol of trust and long-term value in the Indian real estate landscape."







// EDIT THIS FILE to change photos or the WhatsApp number.
// Upload a photo into the "images" folder, then put its exact
// file name on the RIGHT side below.

const WHATSAPP = "234XXXXXXXXXX"; // 234 then the number, no + or spaces
const RESTAURANT = "Commint Bukka";

const PHOTOS = {
  "hero": "jollof-rice.jpg",
  "jollof-rice": "jollof-rice.jpg",
  "fried-rice": "fried-rice.jpg",
  "ofada-rice": "ofada-rice.jpg",
  "amala": "amala.jpg",
  "pounded-yam-egusi": "pounded-yam-egusi.jpg",
  "pepper-soup": "pepper-soup.jpg",
  "grilled-chicken": "grilled-chicken.jpg",
  "peppered-fish": "peppered-fish.jpg",
  "moi-moi": "moi-moi.jpg",
  "plantain": "plantain.jpg",
  "zobo": "zobo.jpg",
  "chapman": "chapman.jpg",
  "water": "water.jpg",
};

const HERO_IMG = "images/" + PHOTOS["hero"];
const MENU = [
  {id:1,cat:"Rice",name:"Party Jollof Rice",desc:"Smoky jollof with fried plantain and coleslaw.",price:3000,img:"images/" + PHOTOS["jollof-rice"],emoji:"🍛"},
  {id:2,cat:"Rice",name:"Fried Rice",desc:"Veggie fried rice served with chicken.",price:3500,img:"images/" + PHOTOS["fried-rice"],emoji:"🍚"},
  {id:3,cat:"Rice",name:"Ofada Rice and Ayamase",desc:"Local rice with spicy green pepper stew.",price:4000,img:"images/" + PHOTOS["ofada-rice"],emoji:"🍲"},
  {id:4,cat:"Soups and Swallow",name:"Amala, Ewedu and Gbegiri",desc:"Served with your choice of meat.",price:3500,img:"images/" + PHOTOS["amala"],emoji:"🥣"},
  {id:5,cat:"Soups and Swallow",name:"Pounded Yam and Egusi",desc:"Rich melon soup with assorted meat.",price:4500,img:"images/" + PHOTOS["pounded-yam-egusi"],emoji:"🍲"},
  {id:6,cat:"Soups and Swallow",name:"Goat Meat Pepper Soup",desc:"Hot, peppery and full of flavour.",price:3500,img:"images/" + PHOTOS["pepper-soup"],emoji:"🍜"},
  {id:7,cat:"Grills and Sides",name:"Grilled Chicken",desc:"Spiced and grilled to order.",price:3000,img:"images/" + PHOTOS["grilled-chicken"],emoji:"🍗"},
  {id:8,cat:"Grills and Sides",name:"Peppered Fish",desc:"Whole fish in house pepper sauce.",price:4000,img:"images/" + PHOTOS["peppered-fish"],emoji:"🐟"},
  {id:9,cat:"Grills and Sides",name:"Moi Moi",desc:"Soft steamed bean pudding.",price:800,img:"images/" + PHOTOS["moi-moi"],emoji:"🫘"},
  {id:10,cat:"Grills and Sides",name:"Fried Plantain",desc:"Sweet, golden and hot.",price:700,img:"images/" + PHOTOS["plantain"],emoji:"🍌"},
  {id:11,cat:"Drinks",name:"Zobo",desc:"Chilled hibiscus drink, 50cl.",price:700,img:"images/" + PHOTOS["zobo"],emoji:"🥤"},
  {id:12,cat:"Drinks",name:"Chapman",desc:"Fruity and fizzy, 50cl.",price:1500,img:"images/" + PHOTOS["chapman"],emoji:"🍹"},
  {id:13,cat:"Drinks",name:"Bottled Water",desc:"75cl.",price:300,img:"images/" + PHOTOS["water"],emoji:"💧"}
];

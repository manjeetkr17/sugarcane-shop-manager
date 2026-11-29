import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { Ingredient, Flavour } from './models/index.js';

await connectDB();

const ingredientDefaults = [
  { name: 'Sugarcane', unit: 'kg', stock: 80, reorderLevel: 20, unitCost: 11.25 },
  { name: 'Lemon', unit: 'piece', stock: 40, reorderLevel: 10, unitCost: 3.75 },
  { name: 'Ginger', unit: 'kg', stock: 200, reorderLevel: 0.25, unitCost: 120 },
  { name: 'Mint', unit: 'kg', stock: 0.5, reorderLevel: 0.15, unitCost: 200 },
  { name: 'Cup', unit: 'piece', stock: 300, reorderLevel: 75, unitCost: 1.5 },
  { name: 'Straw', unit: 'piece', stock: 300, reorderLevel: 75, unitCost: 0.3 },
  { name: 'Chia', unit: 'kg', stock: 0.5, reorderLevel: 0.25, unitCost: 750 },
  { name: 'Pepper', unit: 'kg', stock: 1, reorderLevel: 0.25, unitCost: 600 },
  { name: 'Salt', unit: 'kg', stock: 1, reorderLevel: 0.25, unitCost: 50 },
  { name: 'Jaljeera', unit: 'kg', stock: 1, reorderLevel: 0.25, unitCost: 200 },
  { name: 'Chat Masala', unit: 'kg', stock: 1, reorderLevel: 0.25, unitCost: 300 },
  { name: '500 ml Bottle', unit: 'piece', stock: 0, reorderLevel: 10, unitCost: 0 },
  { name: '1 L Bottle', unit: 'piece', stock: 0, reorderLevel: 10, unitCost: 0 }
];

const byName = {};
for (const data of ingredientDefaults) {
  let ingredient = await Ingredient.findOne({ name: data.name });
  if (!ingredient) ingredient = await Ingredient.create(data);
  byName[data.name] = ingredient._id;
}

const servingRecipe = (extras = []) => [
  { ingredient: byName.Sugarcane, quantity: 0.35 },
  ...extras,
  { ingredient: byName.Cup, quantity: 1 },
  { ingredient: byName.Straw, quantity: 1 }
];

const flavourDefaults = [
  { name: 'Natural', price: 30, description: 'Fresh sugarcane juice', recipe: servingRecipe() },
  { name: 'Lemon', price: 30, description: 'Sugarcane with lemon', recipe: servingRecipe([{ ingredient: byName.Lemon, quantity: 0.5 }]) },
  { name: 'Ginger', price: 30, description: 'Sugarcane with ginger', recipe: servingRecipe([{ ingredient: byName.Ginger, quantity: 0.005 }]) },
  { name: 'Mint', price: 30, description: 'Sugarcane with mint', recipe: servingRecipe([{ ingredient: byName.Mint, quantity: 0.005 }]) },
  { name: 'Chia', price: 40, description: 'Sugarcane with Chia Seeds', recipe: servingRecipe([{ ingredient: byName.Chia, quantity: 0.005 }]) },
  { name: 'Ginger + Lemon', price: 30, description: 'Sugarcane with Ginger + Lemon', recipe: servingRecipe([{ ingredient: byName.Ginger, quantity: 0.005 }, { ingredient: byName.Lemon, quantity: 0.5 }]) },
  { name: 'Pepper + Salt', price: 30, description: 'Sugarcane with Pepper + Salt', recipe: servingRecipe([{ ingredient: byName.Pepper, quantity: 0.005 }, { ingredient: byName.Salt, quantity: 0.005 }]) },
  { name: 'Jaljeera', price: 30, description: 'Sugarcane with Jaljeera', recipe: servingRecipe([{ ingredient: byName.Jaljeera, quantity: 0.005 }]) },
  { name: 'Chat Masala', price: 30, description: 'Sugarcane with Chat Masala', recipe: servingRecipe([{ ingredient: byName['Chat Masala'], quantity: 0.005 }]) }
];

let flavoursAdded = 0;
for (const data of flavourDefaults) {
  if (await Flavour.exists({ name: data.name })) continue;
  await Flavour.create(data);
  flavoursAdded += 1;
}

console.log(`Seeded missing ingredients and ${flavoursAdded} missing flavours.`);
await mongoose.disconnect();

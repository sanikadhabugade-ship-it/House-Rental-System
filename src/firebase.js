// Import Firebase functions
import { initializeApp,getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getDatabase,
  ref,
  get,
  set,
  push,
  remove,
  update,
} from "firebase/database";
import { getStorage } from 'firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCoA6xN07GHrDzB5AD_bAotqljk4RpxgeI",
  authDomain: "rental-63e60.firebaseapp.com",
  projectId: "rental-63e60",
  storageBucket: "rental-63e60.appspot.com",
  messagingSenderId: "508331369211",
  appId: "1:508331369211:web:76458b81029e2cf1bfc65e",
  measurementId: "G-0JH9M23CC6",
};

// Initialize Firebase app

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Firebase Auth and Database instances
const auth = getAuth(app);
const database = getDatabase(app);
const storage = getStorage(app);

//
// ==============================
// 🔹 USER UTILITIES
// ==============================

// Fetch all users
export const fetchUsers = async () => {
  const snapshot = await get(ref(database, "users"));
  const data = snapshot.val();
  if (!data) return [];
  return Object.entries(data).map(([id, user]) => ({ id, ...user }));
};

// Add a user
export const addUser = async (id, user) => {
  await set(ref(database, `users/${id}`), user);
};

// Delete a user
export const deleteUser = async (id) => {
  await remove(ref(database, `users/${id}`));
};

// Toggle user status
export const toggleUserStatus = async (id, newStatus) => {
  await update(ref(database, `users/${id}`), { status: newStatus });
};

//
// ==============================
// 🔹 PROPERTY UTILITIES
// ==============================

// Add a property
export const addProperty = async (propertyData) => {
  await push(ref(database, "properties"), propertyData);
};

// Fetch all properties
export const fetchProperties = async () => {
  const snapshot = await get(ref(database, "properties"));
  const data = snapshot.val();
  if (!data) return [];
  return Object.entries(data).map(([id, property]) => ({ id, ...property }));
};

// Delete a property
export const deleteProperty = async (id) => {
  await remove(ref(database, `properties/${id}`));
};

// Update a property
export const updateProperty = async (id, updatedData) => {
  await update(ref(database, `properties/${id}`), updatedData);
};

//
// ==============================
// 🔹 EXPORTS
// ==============================

export { auth, database, ref, push,storage };

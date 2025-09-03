import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || 'https://your-supabase-url.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'your-supabase-anon-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * User Authentication Functions
 */

// Sign up a new user
export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
}

// Sign in a user
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
}

// Sign out a user
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

// Get the current user
export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

/**
 * Database Functions
 */

// Create a new site
export async function createSite(siteData) {
  const { data, error } = await supabase
    .from('sites')
    .insert(siteData)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

// Get all sites for a user
export async function getUserSites(userId) {
  const { data, error } = await supabase
    .from('sites')
    .select('*')
    .eq('userId', userId)
    .order('createdAt', { ascending: false });
  
  if (error) throw error;
  return data;
}

// Get a site by ID
export async function getSiteById(siteId) {
  const { data, error } = await supabase
    .from('sites')
    .select('*')
    .eq('siteId', siteId)
    .single();
  
  if (error) throw error;
  return data;
}

// Update a site
export async function updateSite(siteId, updates) {
  const { data, error } = await supabase
    .from('sites')
    .update(updates)
    .eq('siteId', siteId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

// Delete a site
export async function deleteSite(siteId) {
  const { error } = await supabase
    .from('sites')
    .delete()
    .eq('siteId', siteId);
  
  if (error) throw error;
  return true;
}

/**
 * Anime Entry Functions
 */

// Add anime to a site
export async function addAnimeToSite(animeData) {
  const { data, error } = await supabase
    .from('animeEntries')
    .insert(animeData)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

// Get all anime for a site
export async function getSiteAnime(siteId) {
  const { data, error } = await supabase
    .from('animeEntries')
    .select('*')
    .eq('siteId', siteId);
  
  if (error) throw error;
  return data;
}

// Update anime entry
export async function updateAnimeEntry(animeEntryId, updates) {
  const { data, error } = await supabase
    .from('animeEntries')
    .update(updates)
    .eq('animeEntryId', animeEntryId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

// Delete anime entry
export async function deleteAnimeEntry(animeEntryId) {
  const { error } = await supabase
    .from('animeEntries')
    .delete()
    .eq('animeEntryId', animeEntryId);
  
  if (error) throw error;
  return true;
}

/**
 * User Favorites Functions
 */

// Add anime to favorites
export async function addToFavorites(favoriteData) {
  const { data, error } = await supabase
    .from('userFavorites')
    .insert(favoriteData)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

// Get user favorites
export async function getUserFavorites(userId) {
  const { data, error } = await supabase
    .from('userFavorites')
    .select('*, animeEntries(*)')
    .eq('userId', userId);
  
  if (error) throw error;
  return data;
}

// Remove from favorites
export async function removeFromFavorites(favoriteId) {
  const { error } = await supabase
    .from('userFavorites')
    .delete()
    .eq('favoriteId', favoriteId);
  
  if (error) throw error;
  return true;
}

/**
 * Comment Functions
 */

// Add a comment
export async function addComment(commentData) {
  const { data, error } = await supabase
    .from('comments')
    .insert(commentData)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

// Get comments for an anime
export async function getAnimeComments(animeEntryId) {
  const { data, error } = await supabase
    .from('comments')
    .select('*, users(userId, email)')
    .eq('animeEntryId', animeEntryId)
    .order('createdAt', { ascending: false });
  
  if (error) throw error;
  return data;
}

// Delete a comment
export async function deleteComment(commentId, userId) {
  const { error } = await supabase
    .from('comments')
    .delete()
    .eq('commentId', commentId)
    .eq('userId', userId);
  
  if (error) throw error;
  return true;
}

/**
 * Subscription Functions
 */

// Get user subscription
export async function getUserSubscription(userId) {
  const { data, error } = await supabase
    .from('users')
    .select('subscription')
    .eq('userId', userId)
    .single();
  
  if (error) throw error;
  return data.subscription;
}

// Update user subscription
export async function updateUserSubscription(userId, subscription) {
  const { data, error } = await supabase
    .from('users')
    .update({ subscription })
    .eq('userId', userId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}


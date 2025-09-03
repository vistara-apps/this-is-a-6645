import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState('free');
  const [sites, setSites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage (will be replaced with Supabase auth)
    const savedUser = localStorage.getItem('animeflow_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setSubscription(userData.subscription || 'free');
      setSites(userData.sites || []);
    }
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login - will be replaced with Supabase auth
    const userData = {
      userId: Date.now().toString(),
      email,
      subscription: 'free',
      sites: [],
      createdAt: new Date().toISOString()
    };
    
    setUser(userData);
    localStorage.setItem('animeflow_user', JSON.stringify(userData));
    return userData;
  };

  const register = (email, password) => {
    // Mock registration - will be replaced with Supabase auth
    return login(email, password);
  };

  const logout = () => {
    setUser(null);
    setSubscription('free');
    setSites([]);
    localStorage.removeItem('animeflow_user');
  };

  const upgradeSubscription = (plan) => {
    const updatedUser = { ...user, subscription: plan };
    setUser(updatedUser);
    setSubscription(plan);
    localStorage.setItem('animeflow_user', JSON.stringify(updatedUser));
  };

  const createSite = (siteData) => {
    const newSite = {
      siteId: Date.now().toString(),
      userId: user.userId,
      name: siteData.name,
      subdomain: siteData.subdomain,
      templateId: siteData.templateId,
      themeSettings: siteData.themeSettings || {},
      contentData: siteData.contentData || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedSites = [...sites, newSite];
    setSites(updatedSites);
    
    const updatedUser = { ...user, sites: updatedSites };
    setUser(updatedUser);
    localStorage.setItem('animeflow_user', JSON.stringify(updatedUser));
    
    return newSite;
  };

  const updateSite = (siteId, updates) => {
    const updatedSites = sites.map(site => 
      site.siteId === siteId 
        ? { ...site, ...updates, updatedAt: new Date().toISOString() }
        : site
    );
    
    setSites(updatedSites);
    
    const updatedUser = { ...user, sites: updatedSites };
    setUser(updatedUser);
    localStorage.setItem('animeflow_user', JSON.stringify(updatedUser));
    
    return updatedSites.find(site => site.siteId === siteId);
  };

  const deleteSite = (siteId) => {
    const updatedSites = sites.filter(site => site.siteId !== siteId);
    setSites(updatedSites);
    
    const updatedUser = { ...user, sites: updatedSites };
    setUser(updatedUser);
    localStorage.setItem('animeflow_user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    subscription,
    sites,
    isLoading,
    login,
    register,
    logout,
    upgradeSubscription,
    createSite,
    updateSite,
    deleteSite,
    isAuthenticated: !!user
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};


import React, { useState } from 'react';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useUser } from '../contexts/UserContext';
import { Save, User, Lock, Bell, Palette, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Settings() {
  const { user, logout } = useUser();
  
  const [activeTab, setActiveTab] = useState('account');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Email is required');
      return;
    }
    
    setLoading(true);
    try {
      // In a real app, this would update the user's account
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Account updated successfully');
    } catch (error) {
      toast.error('Failed to update account');
    } finally {
      setLoading(false);
    }
  };
  
  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('All fields are required');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    
    setLoading(true);
    try {
      // In a real app, this would change the user's password
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Password changed successfully');
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-dark-text">Settings</h1>
            <p className="text-dark-muted mt-1">Manage your account and preferences</p>
          </div>
          
          {/* Tabs */}
          <div className="flex border-b border-dark-border mb-6 overflow-x-auto">
            <button
              className={`px-4 py-2 font-medium text-sm border-b-2 ${
                activeTab === 'account' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-dark-muted hover:text-dark-text'
              }`}
              onClick={() => setActiveTab('account')}
            >
              <User size={16} className="inline mr-2" />
              <span>Account</span>
            </button>
            
            <button
              className={`px-4 py-2 font-medium text-sm border-b-2 ${
                activeTab === 'security' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-dark-muted hover:text-dark-text'
              }`}
              onClick={() => setActiveTab('security')}
            >
              <Lock size={16} className="inline mr-2" />
              <span>Security</span>
            </button>
            
            <button
              className={`px-4 py-2 font-medium text-sm border-b-2 ${
                activeTab === 'notifications' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-dark-muted hover:text-dark-text'
              }`}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={16} className="inline mr-2" />
              <span>Notifications</span>
            </button>
            
            <button
              className={`px-4 py-2 font-medium text-sm border-b-2 ${
                activeTab === 'appearance' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-dark-muted hover:text-dark-text'
              }`}
              onClick={() => setActiveTab('appearance')}
            >
              <Palette size={16} className="inline mr-2" />
              <span>Appearance</span>
            </button>
          </div>
          
          {/* Tab Content */}
          {activeTab === 'account' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Account Settings</h2>
              
              <form onSubmit={handleUpdateAccount}>
                <div className="space-y-6">
                  <Input
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  
                  <div>
                    <h3 className="font-medium mb-2">Subscription</h3>
                    <div className="bg-dark-border p-4 rounded-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium capitalize">{user?.subscription || 'Free'} Plan</p>
                          <p className="text-sm text-dark-muted mt-1">
                            {user?.subscription === 'free' 
                              ? 'Limited features and 1 site' 
                              : 'Unlimited sites and all features'}
                          </p>
                        </div>
                        
                        <Button 
                          variant="outline" 
                          onClick={() => window.location.href = '/billing'}
                        >
                          {user?.subscription === 'free' ? 'Upgrade' : 'Manage'}
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Button 
                      variant="primary" 
                      type="submit"
                      disabled={loading}
                      className="flex items-center"
                    >
                      <Save size={16} className="mr-2" />
                      <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                    </Button>
                  </div>
                </div>
              </form>
            </Card>
          )}
          
          {activeTab === 'security' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Security Settings</h2>
              
              <form onSubmit={handleChangePassword}>
                <div className="space-y-6">
                  <Input
                    label="Current Password"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                  
                  <Input
                    label="New Password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                  
                  <Input
                    label="Confirm New Password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  
                  <div className="pt-4">
                    <Button 
                      variant="primary" 
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? 'Changing Password...' : 'Change Password'}
                    </Button>
                  </div>
                </div>
              </form>
              
              <div className="mt-8 pt-8 border-t border-dark-border">
                <h3 className="font-medium mb-4">Sessions</h3>
                <p className="text-dark-muted mb-4">
                  Sign out of all other sessions across all your devices.
                </p>
                <Button variant="outline">
                  Sign Out Other Sessions
                </Button>
              </div>
              
              <div className="mt-8 pt-8 border-t border-dark-border">
                <h3 className="font-medium mb-4">Account Deletion</h3>
                <p className="text-dark-muted mb-4">
                  Permanently delete your account and all of your content.
                </p>
                <Button variant="danger">
                  Delete Account
                </Button>
              </div>
            </Card>
          )}
          
          {activeTab === 'notifications' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Notification Settings</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Email Notifications</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Site Updates</p>
                        <p className="text-sm text-dark-muted">Receive updates about your sites</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">New Features</p>
                        <p className="text-sm text-dark-muted">Learn about new features and updates</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Marketing</p>
                        <p className="text-sm text-dark-muted">Receive marketing and promotional emails</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button variant="primary">
                    Save Notification Settings
                  </Button>
                </div>
              </div>
            </Card>
          )}
          
          {activeTab === 'appearance' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Appearance Settings</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Theme</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border-2 border-primary rounded-md p-4 bg-dark-surface">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-medium">Dark</span>
                        <div className="w-4 h-4 rounded-full bg-primary"></div>
                      </div>
                      <div className="h-20 bg-dark-bg rounded-md"></div>
                    </div>
                    
                    <div className="border border-dark-border rounded-md p-4 bg-white">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-medium text-gray-900">Light</span>
                        <div className="w-4 h-4 rounded-full border border-dark-border"></div>
                      </div>
                      <div className="h-20 bg-gray-100 rounded-md"></div>
                    </div>
                    
                    <div className="border border-dark-border rounded-md p-4 bg-gradient-to-r from-dark-surface to-gray-100">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-medium">System</span>
                        <div className="w-4 h-4 rounded-full border border-dark-border"></div>
                      </div>
                      <div className="h-20 bg-gradient-to-r from-dark-bg to-gray-200 rounded-md"></div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-4">Accent Color</h3>
                  
                  <div className="flex flex-wrap gap-4">
                    <button className="w-8 h-8 rounded-full bg-primary ring-2 ring-white"></button>
                    <button className="w-8 h-8 rounded-full bg-blue-500"></button>
                    <button className="w-8 h-8 rounded-full bg-green-500"></button>
                    <button className="w-8 h-8 rounded-full bg-yellow-500"></button>
                    <button className="w-8 h-8 rounded-full bg-red-500"></button>
                    <button className="w-8 h-8 rounded-full bg-purple-500"></button>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button variant="primary">
                    Save Appearance Settings
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}


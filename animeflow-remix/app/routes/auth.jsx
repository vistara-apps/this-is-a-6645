import React, { useState } from 'react';
import { useNavigate } from '@remix-run/react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useUser } from '../contexts/UserContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useUser();
  
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    
    setLoading(true);
    
    try {
      if (isLogin) {
        await login(email, password);
        toast.success('Logged in successfully');
      } else {
        await register(email, password);
        toast.success('Account created successfully');
      }
      
      navigate('/dashboard');
    } catch (error) {
      console.error('Auth error:', error);
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };
  
  // Server-side rendering fallback
  if (typeof window === 'undefined') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-dark-bg">
        <Card className="w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary">AnimeFlow</h1>
            <p className="text-dark-muted mt-2">Build and share your anime universe</p>
          </div>
          
          <form>
            <div className="space-y-4">
              <Input
                label="Email"
                type="email"
                placeholder="your@email.com"
                required
              />
              
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                required
              />
              
              <Button
                variant="primary"
                className="w-full mt-2"
                type="submit"
              >
                Sign In
              </Button>
            </div>
          </form>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-dark-bg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary">AnimeFlow</h1>
            <p className="text-dark-muted mt-2">Build and share your anime universe</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <Input
                label="Email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              
              <Button
                variant="primary"
                className="w-full mt-2"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
              </Button>
            </div>
          </form>
          
          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline text-sm"
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}


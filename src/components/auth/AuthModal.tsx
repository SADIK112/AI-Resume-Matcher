'use client';

import { useState, useEffect } from 'react';
import { X, User, Mail, Lock, ArrowLeft, Loader2 } from 'lucide-react';
// import { useAuth } from '@/contexts/AuthContext';
import { LoginFormData, SignupFormData, ForgotPasswordFormData } from '@/types/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: 'login' | 'signup' | 'forgot';
}

export default function AuthModal({ isOpen, onClose, initialView = 'login' }: AuthModalProps) {
  const [view, setView] = useState(initialView);
  const [formData, setFormData] = useState<LoginFormData | SignupFormData | ForgotPasswordFormData>({
    email: '',
    password: '',
    ...(initialView === 'signup' ? { name: '', confirmPassword: '' } : {}),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  // const { login, signup, forgotPassword } = useAuth();

  useEffect(() => {
    if (isOpen) {
      setView(initialView);
      setFormData({
        email: '',
        password: '',
        ...(initialView === 'signup' ? { name: '', confirmPassword: '' } : {}),
      });
      setErrors({});
      setError('');
    }
  }, [isOpen, initialView]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    // Email validation for all forms
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    // Password validation for login and signup
    if (view !== 'forgot') {
      const formWithPassword = formData as LoginFormData | SignupFormData;
      
      if (!formWithPassword.password) {
        newErrors.password = 'Password is required';
      } else if (formWithPassword.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      
      // Additional validation for signup
      if (view === 'signup') {
        const signupData = formWithPassword as SignupFormData;
        if (!signupData.name) {
          newErrors.name = 'Name is required';
        }
        if (signupData.password !== signupData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!validate()) return;
    
    // try {
    //   setIsSubmitting(true);
      
    //   if (view === 'login') {
    //     const loginData = formData as LoginFormData;
    //     await login(loginData.email, loginData.password);
    //     onClose();
    //   } else if (view === 'signup') {
    //     const signupData = formData as SignupFormData;
    //     await signup(signupData.name, signupData.email, signupData.password);
    //     onClose();
    //   } else if (view === 'forgot') {
    //     await forgotPassword(formData.email);
    //     setError('Password reset instructions sent to your email');
    //     setTimeout(() => {
    //       setView('login');
    //     }, 3000);
    //   }
    // } catch (err) {
    //   setError(err instanceof Error ? err.message : 'An error occurred');
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">
            {view === 'login' && 'Welcome Back'}
            {view === 'signup' && 'Create an Account'}
            {view === 'forgot' && 'Reset Your Password'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {view === 'login' && 'Sign in to your account to continue'}
            {view === 'signup' && 'Create your account to get started'}
            {view === 'forgot' && 'Enter your email to receive a password reset link'}
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-md">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {view === 'signup' && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={(formData as SignupFormData).name || ''}
                  onChange={handleChange}
                  className={cn('pl-9', errors.name && 'border-destructive')}
                  placeholder="John Doe"
                />
              </div>
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className={cn('pl-9', errors.email && 'border-destructive')}
                placeholder="you@example.com"
              />
            </div>
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email}</p>
            )}
          </div>
          
          {view !== 'forgot' && (
            <div className="space-y-2">
              <Label htmlFor="password">
                Password
                {view === 'signup' && (
                  <span className="text-muted-foreground text-xs font-normal"> (min 6 characters)</span>
                )}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={(formData as LoginFormData).password || ''}
                  onChange={handleChange}
                  className={cn('pl-9', errors.password && 'border-destructive')}
                  placeholder="••••••••"
                />
              </div>
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>
          )}
          
          {view === 'signup' && (
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={(formData as SignupFormData).confirmPassword || ''}
                  onChange={handleChange}
                  className={cn('pl-9', errors.confirmPassword && 'border-destructive')}
                  placeholder="••••••••"
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-sm text-destructive">{errors.confirmPassword}</p>
              )}
            </div>
          )}
          
          <div className="flex items-center justify-between pt-2">
            {view === 'login' && (
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 text-sm"
                onClick={() => setView('forgot')}
              >
                Forgot password?
              </Button>
            )}
            <div className="text-sm">
              {view === 'login' ? (
                <p className="text-muted-foreground">
                  Don't have an account?{' '}
                  <Button
                    type="button"
                    variant="link"
                    className="h-auto p-0 text-sm"
                    onClick={() => setView('signup')}
                  >
                    Sign up
                  </Button>
                </p>
              ) : view === 'signup' ? (
                <p className="text-muted-foreground">
                  Already have an account?{' '}
                  <Button
                    type="button"
                    variant="link"
                    className="h-auto p-0 text-sm"
                    onClick={() => setView('login')}
                  >
                    Sign in
                  </Button>
                </p>
              ) : null}
            </div>
          </div>
          
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {view === 'login' ? 'Signing in...' : view === 'signup' ? 'Creating account...' : 'Sending...'}
              </>
            ) : (
              <>{view === 'login' ? 'Sign in' : view === 'signup' ? 'Create account' : 'Send reset link'}</>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

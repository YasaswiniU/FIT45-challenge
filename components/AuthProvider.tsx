"use client";
import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

const AuthContext = createContext<{user: any; loading: boolean}>({ user: null, loading: true });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    console.log("AuthProvider mounted");
    
    async function initAuth() {
      try {
        // Get initial session
        const { data: { session } } = await supabase.auth.getSession();
        console.log("Initial session:", session?.user?.user_metadata);
        
        // Set up auth state change listener
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
          async (_event, session) => {
            console.log("Auth state changed:", _event, session?.user?.user_metadata);
            setUser(session?.user ?? null);
            
            if (session?.user) {
              const isAdmin = session.user.user_metadata?.role === 'admin';
              const redirectPath = isAdmin ? '/admin' : '/dashboard';
              if (window.location.pathname === '/') {
                router.replace(redirectPath);
              }
            } else if (window.location.pathname !== '/') {
              router.replace('/');
            }
          }
        );

        // Handle initial session
        if (session?.user) {
          setUser(session.user);
          const isAdmin = session.user.user_metadata?.role === 'admin';
          if (window.location.pathname === '/') {
            const redirectPath = isAdmin ? '/admin' : '/dashboard';
            router.replace(redirectPath);
          }
        }
        
        setLoading(false);

        // Cleanup subscription
        return () => {
          subscription.unsubscribe();
        };
      } catch (error) {
        console.error("Auth initialization error:", error);
        setLoading(false);
      }
    }

    initAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("Auth state change:", event, session?.user?.user_metadata);
      setUser(session?.user || null);
      setLoading(false);
    });

    return () => {
      console.log("AuthProvider cleanup");
      subscription.unsubscribe();
    };
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
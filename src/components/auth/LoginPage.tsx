"use client"

import React, { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Building2, Mail, Lock, Loader2, Info } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function LoginPage() {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = await login(email);
    if (!success) {
      setError('Credenciales inválidas. Por favor intenta con admin@costasol.com o usuario@costasol.com');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#D8CFC0]/30 relative overflow-hidden p-4">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#132F4C]/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#B97A7E]/5 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="w-full max-w-md relative animate-fade-in">
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-3 rounded-2xl shadow-lg">
              <Building2 className="h-8 w-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold tracking-tighter text-primary">HomiCS</h1>
              <p className="text-xs uppercase tracking-widest text-primary/60 font-bold">Centro Digital Costasol</p>
            </div>
          </div>
        </div>

        <Card className="border-none shadow-2xl rounded-3xl overflow-hidden bg-white/90 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-6 pt-8 text-center">
            <CardTitle className="text-2xl font-bold text-primary">Bienvenido de nuevo</CardTitle>
            <CardDescription className="text-muted-foreground">
              Ingresa tus credenciales corporativas para acceder
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="correo@costasol.com"
                    className="pl-10 h-12 bg-muted/50 border-transparent focus:border-primary rounded-xl"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="Contraseña"
                    className="pl-10 h-12 bg-muted/50 border-transparent focus:border-primary rounded-xl"
                    defaultValue="costasol2024"
                    required
                  />
                </div>
              </div>

              {error && (
                <Alert variant="destructive" className="rounded-xl bg-destructive/5 text-destructive border-destructive/20">
                  <AlertDescription className="text-xs">{error}</AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full h-12 text-md font-semibold rounded-xl bg-primary hover:bg-primary/90 transition-all"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Iniciando sesión...
                  </>
                ) : (
                  'Ingresar'
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 pb-8 border-t border-muted/50 pt-6">
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <Info className="h-4 w-4 mt-0.5 shrink-0 text-accent-foreground" />
              <div>
                <p className="font-semibold mb-1">Cuentas de prueba (simulación):</p>
                <p>• Admin: admin@costasol.com</p>
                <p>• Usuario: usuario@costasol.com</p>
              </div>
            </div>
          </CardFooter>
        </Card>
        
        <p className="mt-8 text-center text-sm text-primary/40 font-medium">
          © 2024 Costasol S.A. | División Digital
        </p>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';

const Login = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            navigate('/');
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
            <div className="mb-8 flex flex-col items-center">
                <div className="bg-primary-600 p-3 rounded-xl mb-4 shadow-lg shadow-primary-500/30">
                    <Activity className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Welcome to HealthOne</h1>
                <p className="text-slate-500 mt-2">Sign in to your healthcare portal</p>
            </div>

            <Card className="w-full max-w-md shadow-xl border-slate-100">
                <CardContent className="p-8">
                    <form onSubmit={handleLogin} className="space-y-5">
                        <Input
                            id="email"
                            type="email"
                            label="Email Address"
                            placeholder="doctor@healthone.com"
                            required
                        />
                        <div>
                            <Input
                                id="password"
                                type="password"
                                label="Password"
                                placeholder="••••••••"
                                required
                            />
                            <div className="flex justify-end mt-1">
                                <Link to="#" className="text-xs font-medium text-primary-600 hover:text-primary-700">
                                    Forgot password?
                                </Link>
                            </div>
                        </div>

                        <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm text-slate-500">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700">
                            Create account
                        </Link>
                    </div>
                </CardContent>
            </Card>

            <p className="mt-8 text-xs text-slate-400">
                &copy; {new Date().getFullYear()} HealthOne Inc. All rights reserved.
            </p>
        </div>
    );
};

export default Login;

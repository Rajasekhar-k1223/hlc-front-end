import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';

const Register = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = (e: React.FormEvent) => {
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
            <Link to="/login" className="absolute top-8 left-8 text-sm font-medium text-slate-600 hover:text-primary-600">
                &larr; Back to Login
            </Link>

            <div className="mb-8 flex flex-col items-center">
                <div className="bg-primary-600 p-3 rounded-xl mb-4 shadow-lg shadow-primary-500/30">
                    <Activity className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Create an Account</h1>
                <p className="text-slate-500 mt-2">Join HealthOne management system</p>
            </div>

            <Card className="w-full max-w-md shadow-xl border-slate-100">
                <CardContent className="p-8">
                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                            <Input id="firstName" label="First Name" placeholder="John" required />
                            <Input id="lastName" label="Last Name" placeholder="Doe" required />
                        </div>
                        <Input
                            id="email"
                            type="email"
                            label="Email Address"
                            placeholder="john@example.com"
                            required
                        />
                        <Input
                            id="password"
                            type="password"
                            label="Password"
                            placeholder="••••••••"
                            required
                        />
                        <Input
                            id="confirmPassword"
                            type="password"
                            label="Confirm Password"
                            placeholder="••••••••"
                            required
                        />

                        <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                            Create Account
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm text-slate-500">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">
                            Sign in
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Register;

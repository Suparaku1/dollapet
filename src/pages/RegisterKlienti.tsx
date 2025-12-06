import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';

export default function RegisterKlienti() {
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', phone: '', address: '', city: 'Elbasan'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const clientId = `KL${Date.now().toString().slice(-8)}`;
      await signUp(formData.email, formData.password, {
        full_name: formData.fullName,
        role: 'klienti',
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
      });
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('klienti_profile').insert({
          user_id: user.id,
          client_id: clientId,
        });
      }
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'Gabim gjatë regjistrimit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Regjistrim si Klient</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">{error}</div>}
            <div className="space-y-2">
              <Label htmlFor="fullName">Emri i Plotë</Label>
              <Input id="fullName" required value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Fjalëkalimi</Label>
              <Input id="password" type="password" required value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefoni</Label>
              <Input id="phone" required value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Adresa</Label>
              <Input id="address" required value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})} />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Duke u regjistruar...' : 'Regjistrohu'}
            </Button>
            <div className="text-center text-sm">
              <Link to="/register" className="text-blue-600 hover:underline">Kthehu pas</Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

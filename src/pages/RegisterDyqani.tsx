import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';

export default function RegisterDyqani() {
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', phone: '', businessName: '', businessLicense: ''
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
      await signUp(formData.email, formData.password, {
        full_name: formData.fullName,
        role: 'dyqani',
        phone: formData.phone,
      });
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const apiKey = `DQ${Date.now().toString(36).toUpperCase()}`;
        await supabase.from('dyqani_profile').insert({
          user_id: user.id,
          business_name: formData.businessName,
          business_license: formData.businessLicense,
          api_key: apiKey,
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Regjistrim si Dyqan/Amazon</CardTitle>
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
              <Label htmlFor="businessName">Emri i Biznesit</Label>
              <Input id="businessName" required value={formData.businessName}
                onChange={(e) => setFormData({...formData, businessName: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="businessLicense">Numri i Licencës</Label>
              <Input id="businessLicense" required value={formData.businessLicense}
                onChange={(e) => setFormData({...formData, businessLicense: e.target.value})} />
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

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';

export default function RegisterKorrieri() {
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', phone: '', vehicleType: '', licensePlate: ''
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
        role: 'korrieri',
        phone: formData.phone,
      });
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('korrieri_profile').insert({
          user_id: user.id,
          vehicle_type: formData.vehicleType,
          license_plate: formData.licensePlate,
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Regjistrim si Korrieri</CardTitle>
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
              <Label htmlFor="vehicleType">Lloji i Mjetit</Label>
              <Select value={formData.vehicleType} onValueChange={(v) => setFormData({...formData, vehicleType: v})}>
                <SelectTrigger><SelectValue placeholder="Zgjidhni llojin" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="motor">Motor</SelectItem>
                  <SelectItem value="makinë">Makinë</SelectItem>
                  <SelectItem value="furgon">Furgon</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="licensePlate">Targa</Label>
              <Input id="licensePlate" required value={formData.licensePlate}
                onChange={(e) => setFormData({...formData, licensePlate: e.target.value})} />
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

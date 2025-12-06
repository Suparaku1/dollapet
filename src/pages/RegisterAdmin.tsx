import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default function RegisterAdmin() {
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', phone: '', adminCode: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (formData.adminCode !== 'DOLLAPET2024') {
      setError('Kodi i administratorit është i gabuar');
      return;
    }
    setLoading(true);
    try {
      await signUp(formData.email, formData.password, {
        full_name: formData.fullName,
        role: 'admin',
        phone: formData.phone,
      });
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'Gabim gjatë regjistrimit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Regjistrim si Administrator</CardTitle>
          <CardDescription className="flex items-center gap-2 text-amber-600">
            <AlertCircle className="w-4 h-4" />
            Kërkohet kod special administratori
          </CardDescription>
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
              <Label htmlFor="adminCode">Kodi i Administratorit</Label>
              <Input id="adminCode" type="password" required value={formData.adminCode}
                onChange={(e) => setFormData({...formData, adminCode: e.target.value})}
                placeholder="Vendosni kodin special" />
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

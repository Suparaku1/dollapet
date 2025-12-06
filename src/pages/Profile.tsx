import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, History, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, profile, updateProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: '', phone: '', address: '', city: ''
  });
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        address: profile.address || '',
        city: profile.city || '',
      });
    }
    fetchActivities();
  }, [profile]);

  const fetchActivities = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('activity_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(10);
    if (data) setActivities(data);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(formData);
      alert('Profili u përditësua me sukses!');
    } catch (err) {
      alert('Gabim gjatë përditësimit');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <User className="w-6 h-6" />
              Profili im
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="info">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="info">Informacioni</TabsTrigger>
                <TabsTrigger value="activity">Aktiviteti</TabsTrigger>
                <TabsTrigger value="settings">Cilësimet</TabsTrigger>
              </TabsList>
              <TabsContent value="info" className="space-y-4">
                <form onSubmit={handleUpdate} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input value={profile.email} disabled />
                    </div>
                    <div className="space-y-2">
                      <Label>Roli</Label>
                      <Input value={profile.role.toUpperCase()} disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="full_name">Emri i Plotë</Label>
                      <Input id="full_name" value={formData.full_name}
                        onChange={(e) => setFormData({...formData, full_name: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefoni</Label>
                      <Input id="phone" value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Adresa</Label>
                      <Input id="address" value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">Qyteti</Label>
                      <Input id="city" value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})} />
                    </div>
                  </div>
                  <Button type="submit" disabled={loading}>
                    {loading ? 'Duke ruajtur...' : 'Ruaj Ndryshimet'}
                  </Button>
                </form>
              </TabsContent>
              <TabsContent value="activity">
                <div className="space-y-4">
                  <h3 className="font-semibold flex items-center gap-2">
                    <History className="w-5 h-5" />
                    Aktiviteti i Fundit
                  </h3>
                  {activities.length === 0 ? (
                    <p className="text-gray-500">Nuk ka aktivitet të regjistruar</p>
                  ) : (
                    <div className="space-y-2">
                      {activities.map((activity) => (
                        <div key={activity.id} className="p-3 bg-gray-50 rounded-lg">
                          <p className="font-medium">{activity.action}</p>
                          <p className="text-sm text-gray-600">{activity.details}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(activity.created_at).toLocaleString('sq-AL')}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="settings">
                <div className="space-y-4">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Cilësimet e Llogarisë
                  </h3>
                  <Button variant="destructive" onClick={handleSignOut} className="flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Dil nga Llogaria
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

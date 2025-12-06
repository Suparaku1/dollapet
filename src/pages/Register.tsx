import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Store, Truck, User } from 'lucide-react';

export default function Register() {
  const roles = [
    {
      type: 'klienti',
      title: 'Klient',
      description: 'Për të marrë dhe gjurmuar pakot tuaja',
      icon: User,
      color: 'from-blue-500 to-blue-600',
    },
    {
      type: 'korrieri',
      title: 'Korrieri',
      description: 'Për të dorëzuar pakot në dollapë',
      icon: Truck,
      color: 'from-green-500 to-green-600',
    },
    {
      type: 'dyqani',
      title: 'Dyqani/Amazon',
      description: 'Për të menaxhuar dërgesat tuaja',
      icon: Store,
      color: 'from-purple-500 to-purple-600',
    },
    {
      type: 'admin',
      title: 'Administrator',
      description: 'Për të menaxhuar sistemin',
      icon: Package,
      color: 'from-red-500 to-red-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Zgjidhni Llojin e Llogarisë</h1>
          <p className="text-gray-600">Krijoni një llogari të re sipas rolit tuaj</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {roles.map((role) => (
            <Link key={role.type} to={`/register/${role.type}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${role.color} flex items-center justify-center mb-4`}>
                    <role.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle>{role.title}</CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Keni tashmë llogari?{' '}
            <Link to="/login" className="text-blue-600 hover:underline font-medium">
              Hyni këtu
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Users, UserPlus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const FamilyProfilesPage = () => {
  const { currentUser } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  
  const [formData, setFormData] = useState({ name: '', age: '', gender: '', relationship: '' });

  useEffect(() => {
    fetchProfiles();
  }, [currentUser]);

  const fetchProfiles = async () => {
    if (!currentUser) return;
    try {
      const records = await pb.collection('family_profiles').getFullList({
        filter: `user_id="${currentUser.id}"`,
        sort: '-created',
        $autoCancel: false
      });
      setProfiles(records);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await pb.collection('family_profiles').create({
        user_id: currentUser.id,
        ...formData,
        age: parseInt(formData.age)
      }, { $autoCancel: false });
      toast.success('Family member added');
      setIsAdding(false);
      setFormData({ name: '', age: '', gender: '', relationship: '' });
      fetchProfiles();
    } catch (error) {
      toast.error('Failed to add profile');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this profile?')) return;
    try {
      await pb.collection('family_profiles').delete(id, { $autoCancel: false });
      toast.success('Profile deleted');
      fetchProfiles();
    } catch (error) {
      toast.error('Failed to delete profile');
    }
  };

  return (
    <>
      <Helmet><title>Family Profiles - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-lighter-bg">
        <Header />
        <main className="flex-1 py-12 max-w-5xl mx-auto w-full px-4">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
              <Users className="w-8 h-8 text-primary" /> Family Profiles
            </h1>
            <Button onClick={() => setIsAdding(!isAdding)} className="bg-primary hover:bg-primary/90 text-white gap-2">
              <UserPlus className="w-4 h-4" /> Add Member
            </Button>
          </div>

          {isAdding && (
            <form onSubmit={handleAdd} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label>Name</Label><Input value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} required className="text-gray-900" /></div>
              <div><Label>Age</Label><Input type="number" value={formData.age} onChange={e=>setFormData({...formData, age: e.target.value})} required className="text-gray-900" /></div>
              <div>
                <Label>Gender</Label>
                <Select onValueChange={v => setFormData({...formData, gender: v})}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Relationship</Label><Input value={formData.relationship} onChange={e=>setFormData({...formData, relationship: e.target.value})} required placeholder="e.g. Mother, Son" className="text-gray-900" /></div>
              <div className="md:col-span-2 flex justify-end gap-2 mt-2">
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button type="submit" className="bg-primary text-white">Save Profile</Button>
              </div>
            </form>
          )}

          {loading ? (
            <p>Loading profiles...</p>
          ) : profiles.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No family members added</h3>
              <p className="text-gray-500 mb-4">Add your family members to track their health independently.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profiles.map(profile => (
                <div key={profile.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative group">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-xl mb-4">
                    {profile.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-xl text-gray-900">{profile.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{profile.relationship} • {profile.age} yrs • {profile.gender}</p>
                  
                  <div className="pt-4 border-t flex justify-between items-center">
                    <Button variant="outline" size="sm" className="text-primary border-primary/20 hover:bg-primary/5">View Health</Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(profile.id)} className="text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default FamilyProfilesPage;
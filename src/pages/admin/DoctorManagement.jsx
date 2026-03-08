import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserCog, Edit2, Briefcase, Clock, Star, Search } from 'lucide-react';

export default function DoctorManagement() {
  const { getDoctors } = useAuth();
  const doctors = getDoctors();
  const [search, setSearch] = useState('');

  const filtered = doctors.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-800">Doctor Management</h1>
          <p className="text-surface-400 mt-1">Manage doctor profiles and working hours</p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search doctors..." className="input pl-10" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(doc => (
          <div key={doc.id} className="card hover:shadow-lg transition-all">
            <div className="card-body">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-100 to-accent-100 flex items-center justify-center text-xl font-bold text-purple-600">
                  {doc.name.split(' ').pop().charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-surface-800">{doc.name}</h3>
                  <span className="badge badge-info">{doc.specialization}</span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-surface-500">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{doc.experience} years experience</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-surface-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Mon-Fri, 9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-surface-500">
                  <Star className="w-3.5 h-3.5 text-warning-400" />
                  <span>4.{5 + (doc.experience % 5)}/5 rating</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-surface-100">
                <span className="badge badge-success">Active</span>
                <button className="btn btn-secondary btn-sm"><Edit2 className="w-3 h-3" /> Edit</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

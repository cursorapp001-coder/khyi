import React from 'react';
import { type TeamMember } from '../types';

interface TeamProps {
  teamMembers: TeamMember[];
}

const Team: React.FC<TeamProps> = ({ teamMembers }) => {
  return (
    <section id="tim" className="py-20 bg-background-body">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Struktur Pengurus</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Para pemimpin yang berdedikasi dalam membawa KHYI Law Firm ke tingkat selanjutnya.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="text-center bg-background-card p-6 rounded-3xl border border-border-color hover:border-primary/50 transition-all duration-300 group">
              <img 
                src={member.imageUrl} 
                alt={`Portrait of ${member.name}`}
                className="w-40 h-40 mx-auto rounded-full object-cover shadow-lg border-4 border-border-color group-hover:border-primary transition-all duration-300"
              />
              <h3 className="mt-6 text-xl font-sans font-bold text-white">{member.name}</h3>
              <p className="mt-1 text-primary font-semibold">{member.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

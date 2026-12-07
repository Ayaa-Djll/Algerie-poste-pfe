import React from 'react';

interface BadgeProps {
  variant?: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'gray' | 'gold';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'blue', children, className = '' }) => {
  const variantStyles = {
    blue: 'bg-[#edf4fc] text-[#1e58b8] border-[#c8ddf6]',
    green: 'bg-[#eaf8ee] text-[#1e7e34] border-[#c1ebd0]',
    amber: 'bg-[#fef6e7] text-[#975a16] border-[#fcdfa9]',
    red: 'bg-[#fef0f0] text-[#c53030] border-[#fed7d7]',
    purple: 'bg-[#f3f0fc] text-[#553c9a] border-[#d6bcfa]',
    gray: 'bg-[#f1f5f9] text-[#475569] border-[#e2e8f0]',
    gold: 'bg-[#fffbeb] text-[#b45309] border-[#fde68a]',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export const RoleBadge: React.FC<{ role: string }> = ({ role }) => {
  switch (role) {
    case 'Super Administrateur':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#edf4fc] text-[#12449a] border border-[#b9d5f8] shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          Super Administrateur
        </span>
      );
    case 'Administrateur limité':
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f1f5f9] text-[#334155] border border-[#cbd5e1]">
          Administrateur limité
        </span>
      );
    case 'Administrateur':
      return <Badge variant="blue">Administrateur</Badge>;
    case 'Directeur':
      return <Badge variant="green">Directeur</Badge>;
    case 'Analyste':
      return <Badge variant="purple">Analyste</Badge>;
    case 'Agent de bureau':
      return <Badge variant="amber">Agent de bureau</Badge>;
    default:
      return <Badge variant="gray">{role}</Badge>;
  }
};

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  switch (status) {
    case 'Actif':
    case 'Prêt':
    case 'Jour J':
      return <Badge variant="green">{status}</Badge>;
    case 'Désactivé':
    case 'Rattrapage':
    case "Date différente d'aujourd'hui":
      return <Badge variant="amber">{status}</Badge>;
    case 'Bureau inconnu':
    case 'Rejeté':
      return <Badge variant="red">{status}</Badge>;
    case 'Doublon':
      return <Badge variant="blue">{status}</Badge>;
    default:
      return <Badge variant="gray">{status}</Badge>;
  }
};

import React from 'react';

interface DashboardCardProps {
  children: React.ReactNode;
  variant?: 'metric' | 'chart' | 'list' | 'default';
  className?: string;
}

export function DashboardCard({ children, variant = 'default', className = '' }: DashboardCardProps) {
  const baseClasses = 'bg-surface border border-border rounded-xl shadow-card transition-all duration-200 hover:shadow-elevated';
  
  const variantClasses = {
    metric: 'p-6',
    chart: 'p-6',
    list: 'p-0 overflow-hidden',
    default: 'p-6'
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  );
}
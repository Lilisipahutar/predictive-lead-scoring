import { Card, CardContent } from './ui/card';
import { TrendingUp, Users, Target, Award } from 'lucide-react';

interface StatsCardsProps {
  totalLeads: number;
  highScoreLeads: number;
  mediumScoreLeads: number;
  lowScoreLeads: number;
}

export function StatsCards({ totalLeads, highScoreLeads, mediumScoreLeads, lowScoreLeads }: StatsCardsProps) {
  const stats = [
    {
      title: 'Total Leads',
      value: totalLeads,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'High Priority',
      value: highScoreLeads,
      icon: Award,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Medium Priority',
      value: mediumScoreLeads,
      icon: Target,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      title: 'Low Priority',
      value: lowScoreLeads,
      icon: TrendingUp,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

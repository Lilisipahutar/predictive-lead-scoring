import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Search, Filter } from 'lucide-react';
import { Button } from './ui/button';

interface FilterPanelProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  scoreFilter: string;
  onScoreFilterChange: (value: string) => void;
  jobFilter: string;
  onJobFilterChange: (value: string) => void;
  onReset: () => void;
}

export function FilterPanel({
  searchQuery,
  onSearchChange,
  scoreFilter,
  onScoreFilterChange,
  jobFilter,
  onJobFilterChange,
  onReset,
}: FilterPanelProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-gray-900">Filter & Pencarian</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="search">Cari Nama/ID</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="search"
                type="text"
                placeholder="Cari nasabah..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="score-filter">Prioritas Lead</Label>
            <Select value={scoreFilter} onValueChange={onScoreFilterChange}>
              <SelectTrigger id="score-filter">
                <SelectValue placeholder="Semua Prioritas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Prioritas</SelectItem>
                <SelectItem value="High">High Priority</SelectItem>
                <SelectItem value="Medium">Medium Priority</SelectItem>
                <SelectItem value="Low">Low Priority</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="job-filter">Pekerjaan</Label>
            <Select value={jobFilter} onValueChange={onJobFilterChange}>
              <SelectTrigger id="job-filter">
                <SelectValue placeholder="Semua Pekerjaan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Pekerjaan</SelectItem>
                <SelectItem value="management">Management</SelectItem>
                <SelectItem value="technician">Technician</SelectItem>
                <SelectItem value="entrepreneur">Entrepreneur</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="retired">Retired</SelectItem>
                <SelectItem value="services">Services</SelectItem>
                <SelectItem value="blue-collar">Blue Collar</SelectItem>
                <SelectItem value="self-employed">Self Employed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={onReset}
              className="w-full"
            >
              Reset Filter
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

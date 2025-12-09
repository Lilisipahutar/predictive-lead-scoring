import { useState } from 'react';
import { Customer } from '../types/customer';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Eye, Phone, TrendingUp, TrendingDown, Pencil, Trash2 } from 'lucide-react'; // Tambah icon Pencil & Trash2
import { Card } from './ui/card';

interface CustomerTableProps {
  customers: Customer[];
  onViewDetails: (customer: Customer) => void;
  // --- TAMBAHAN PROPS CRUD ---
  onEdit: (customer: Customer) => void;
  onDelete: (id: number) => void;
  // ---------------------------
}

export function CustomerTable({ customers, onViewDetails, onEdit, onDelete }: CustomerTableProps) {
  const [sortField, setSortField] = useState<keyof Customer>('score');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const handleSort = (field: keyof Customer) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedCustomers = [...customers].sort((a, b) => {
    // @ts-ignore
    const aValue = a[sortField];
    // @ts-ignore
    const bValue = b[sortField];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    return 0;
  });

  const getScoreBadge = (score: number, category: string) => {
    if (category === 'High') {
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{score}%</Badge>;
    } else if (category === 'Medium') {
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{score}%</Badge>;
    } else {
      return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">{score}%</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>
                <button onClick={() => handleSort('name')} className="flex items-center gap-1 hover:text-gray-900">
                  Nama Nasabah
                  {sortField === 'name' && (sortDirection === 'asc' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />)}
                </button>
              </TableHead>
              <TableHead>
                <button onClick={() => handleSort('age')} className="flex items-center gap-1 hover:text-gray-900">
                  Usia
                  {sortField === 'age' && (sortDirection === 'asc' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />)}
                </button>
              </TableHead>
              <TableHead>Pekerjaan</TableHead>
              <TableHead>Saldo</TableHead>
              <TableHead>
                <button onClick={() => handleSort('score')} className="flex items-center gap-1 hover:text-gray-900">
                  Lead Score
                  {sortField === 'score' && (sortDirection === 'asc' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />)}
                </button>
              </TableHead>
              <TableHead>Prioritas</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCustomers.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                        Belum ada data nasabah. Silakan tambah data baru.
                    </TableCell>
                </TableRow>
            ) : (
                sortedCustomers.map((customer) => (
                <TableRow key={customer.id} className="hover:bg-gray-50">
                    <TableCell className="text-gray-900 font-mono text-xs">{customer.id}</TableCell>
                    <TableCell>
                    <div>
                        <p className="text-gray-900 font-medium">{customer.name}</p>
                        <p className="text-xs text-gray-500">{customer.phone}</p>
                    </div>
                    </TableCell>
                    <TableCell className="text-gray-600">{customer.age} Thn</TableCell>
                    <TableCell className="capitalize text-gray-600">{customer.job}</TableCell>
                    <TableCell className="text-gray-600">{formatCurrency(customer.balance)}</TableCell>
                    <TableCell>{getScoreBadge(customer.score, customer.scoreCategory)}</TableCell>
                    <TableCell>
                    {customer.scoreCategory === 'High' && <Badge className="bg-green-600 hover:bg-green-700">High</Badge>}
                    {customer.scoreCategory === 'Medium' && <Badge className="bg-yellow-600 hover:bg-yellow-700">Medium</Badge>}
                    {customer.scoreCategory === 'Low' && <Badge variant="secondary">Low</Badge>}
                    </TableCell>
                    
                    {/* --- KOLOM AKSI (CRUD) --- */}
                    <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                        {/* Hapus */}
                        <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                        onClick={(e) => { e.stopPropagation(); onDelete(customer.id); }}
                        title="Hapus Nasabah"
                        >
                        <Trash2 className="w-4 h-4" />
                        </Button>

                        {/* Edit */}
                        <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        onClick={(e) => { e.stopPropagation(); onEdit(customer); }}
                        title="Edit Data"
                        >
                        <Pencil className="w-4 h-4" />
                        </Button>

                        {/* Detail */}
                        <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onViewDetails(customer)}
                        className="ml-1 h-8 text-xs"
                        >
                        <Eye className="w-3.5 h-3.5 mr-1" /> Detail
                        </Button>
                    </div>
                    </TableCell>
                </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
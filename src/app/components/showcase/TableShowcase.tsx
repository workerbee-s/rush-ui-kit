import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Badge } from '../ui/badge';

export function TableShowcase() {
  const data = [
    { id: '001', name: 'Alice Johnson', email: 'alice@example.com', status: 'Active', role: 'Admin', priority: 'High' },
    { id: '002', name: 'Bob Smith', email: 'bob@example.com', status: 'Pending', role: 'User', priority: 'Medium' },
    { id: '003', name: 'Carol White', email: 'carol@example.com', status: 'Active', role: 'Editor', priority: 'Low' },
    { id: '004', name: 'David Brown', email: 'david@example.com', status: 'Inactive', role: 'User', priority: 'High' },
    { id: '005', name: 'Eve Davis', email: 'eve@example.com', status: 'Active', role: 'Admin', priority: 'Urgent' },
  ];

  return (
    <div className="space-y-8">
      {/* Standard Table with Styled Header */}
      <div>
        <h3 className="mb-3 text-sm" style={{ color: 'var(--rush-text-2)' }}>
          Standard Table with Styled Header
        </h3>
        <div className="rounded-lg overflow-hidden" style={{ 
          border: '1px solid var(--rush-border)',
          boxShadow: 'var(--rush-shadow-md)'
        }}>
          <Table>
            <TableHeader>
              <TableRow 
                className="border-b hover:bg-transparent" 
                style={{ 
                  borderColor: 'var(--rush-border)',
                  background: 'var(--rush-bg2)'
                }}
              >
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>ID</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Name</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Email</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Role</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Status</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Priority</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, index) => (
                <TableRow 
                  key={row.id} 
                  className="border-b transition-colors hover:bg-[var(--rush-hover-bg)]"
                  style={{ 
                    borderColor: 'var(--rush-border)',
                    background: 'var(--rush-bg3)'
                  }}
                >
                  <TableCell className="font-mono text-sm" style={{ color: 'var(--rush-text-3)' }}>
                    {row.id}
                  </TableCell>
                  <TableCell className="font-medium" style={{ color: 'var(--rush-text-1)' }}>{row.name}</TableCell>
                  <TableCell style={{ color: 'var(--rush-text-3)' }}>{row.email}</TableCell>
                  <TableCell style={{ color: 'var(--rush-text-2)' }}>{row.role}</TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        row.status === 'Active' 
                          ? 'bg-[var(--rush-teal)] text-white'
                          : row.status === 'Pending'
                          ? 'bg-[var(--rush-amber)] text-white'
                          : 'bg-[var(--rush-bg2)] text-[var(--rush-text-3)] border border-[var(--rush-border)]'
                      }
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        row.priority === 'Urgent' || row.priority === 'High'
                          ? 'bg-[var(--rush-red)] text-white'
                          : row.priority === 'Medium'
                          ? 'bg-[var(--rush-amber)] text-white'
                          : 'bg-[var(--rush-bg2)] text-[var(--rush-text-3)] border border-[var(--rush-border)]'
                      }
                    >
                      {row.priority}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Table with Teal Header */}
      <div>
        <h3 className="mb-3 text-sm" style={{ color: 'var(--rush-text-2)' }}>
          Table with Teal Accent Header
        </h3>
        <div className="rounded-lg overflow-hidden" style={{ 
          border: '1px solid var(--rush-border)',
          boxShadow: 'var(--rush-shadow-md)'
        }}>
          <Table>
            <TableHeader>
              <TableRow 
                className="border-b hover:bg-transparent" 
                style={{ 
                  borderColor: 'var(--rush-teal)',
                  background: 'var(--rush-teal)',
                  color: 'white'
                }}
              >
                <TableHead className="font-semibold text-white">ID</TableHead>
                <TableHead className="font-semibold text-white">Name</TableHead>
                <TableHead className="font-semibold text-white">Email</TableHead>
                <TableHead className="font-semibold text-white">Role</TableHead>
                <TableHead className="font-semibold text-white">Status</TableHead>
                <TableHead className="font-semibold text-white">Priority</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, index) => (
                <TableRow 
                  key={row.id} 
                  className="border-b transition-colors hover:bg-[var(--rush-hover-bg)]"
                  style={{ 
                    borderColor: 'var(--rush-border)',
                    background: 'var(--rush-bg3)'
                  }}
                >
                  <TableCell className="font-mono text-sm" style={{ color: 'var(--rush-text-3)' }}>
                    {row.id}
                  </TableCell>
                  <TableCell className="font-medium" style={{ color: 'var(--rush-text-1)' }}>{row.name}</TableCell>
                  <TableCell style={{ color: 'var(--rush-text-3)' }}>{row.email}</TableCell>
                  <TableCell style={{ color: 'var(--rush-text-2)' }}>{row.role}</TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        row.status === 'Active' 
                          ? 'bg-[var(--rush-teal)] text-white'
                          : row.status === 'Pending'
                          ? 'bg-[var(--rush-amber)] text-white'
                          : 'bg-[var(--rush-bg2)] text-[var(--rush-text-3)] border border-[var(--rush-border)]'
                      }
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        row.priority === 'Urgent' || row.priority === 'High'
                          ? 'bg-[var(--rush-red)] text-white'
                          : row.priority === 'Medium'
                          ? 'bg-[var(--rush-amber)] text-white'
                          : 'bg-[var(--rush-bg2)] text-[var(--rush-text-3)] border border-[var(--rush-border)]'
                      }
                    >
                      {row.priority}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Striped Table */}
      <div>
        <h3 className="mb-3 text-sm" style={{ color: 'var(--rush-text-2)' }}>
          Striped Table (Alternating Rows)
        </h3>
        <div className="rounded-lg overflow-hidden" style={{ 
          border: '1px solid var(--rush-border)',
          boxShadow: 'var(--rush-shadow-md)'
        }}>
          <Table>
            <TableHeader>
              <TableRow 
                className="border-b hover:bg-transparent" 
                style={{ 
                  borderColor: 'var(--rush-border)',
                  background: 'var(--rush-bg-sunken)'
                }}
              >
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>ID</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Name</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Email</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Role</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Status</TableHead>
                <TableHead className="font-semibold" style={{ color: 'var(--rush-text-1)' }}>Priority</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, index) => (
                <TableRow 
                  key={row.id} 
                  className="border-b transition-colors hover:bg-[var(--rush-hover-bg)]"
                  style={{ 
                    borderColor: 'var(--rush-border)',
                    background: index % 2 === 0 ? 'var(--rush-bg3)' : 'var(--rush-bg2)'
                  }}
                >
                  <TableCell className="font-mono text-sm" style={{ color: 'var(--rush-text-3)' }}>
                    {row.id}
                  </TableCell>
                  <TableCell className="font-medium" style={{ color: 'var(--rush-text-1)' }}>{row.name}</TableCell>
                  <TableCell style={{ color: 'var(--rush-text-3)' }}>{row.email}</TableCell>
                  <TableCell style={{ color: 'var(--rush-text-2)' }}>{row.role}</TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        row.status === 'Active' 
                          ? 'bg-[var(--rush-teal)] text-white'
                          : row.status === 'Pending'
                          ? 'bg-[var(--rush-amber)] text-white'
                          : 'bg-[var(--rush-bg2)] text-[var(--rush-text-3)] border border-[var(--rush-border)]'
                      }
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        row.priority === 'Urgent' || row.priority === 'High'
                          ? 'bg-[var(--rush-red)] text-white'
                          : row.priority === 'Medium'
                          ? 'bg-[var(--rush-amber)] text-white'
                          : 'bg-[var(--rush-bg2)] text-[var(--rush-text-3)] border border-[var(--rush-border)]'
                      }
                    >
                      {row.priority}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Compact Table with Minimal Header */}
      <div>
        <h3 className="mb-3 text-sm" style={{ color: 'var(--rush-text-2)' }}>
          Compact Table with Minimal Header
        </h3>
        <div className="rounded-lg overflow-hidden" style={{ 
          border: '1px solid var(--rush-border)',
          boxShadow: 'var(--rush-shadow-md)'
        }}>
          <Table>
            <TableHeader>
              <TableRow 
                className="border-b hover:bg-transparent" 
                style={{ 
                  borderColor: 'var(--rush-border)',
                  background: 'var(--rush-bg-sunken)'
                }}
              >
                <TableHead className="font-semibold py-3" style={{ color: 'var(--rush-text-2)' }}>ID</TableHead>
                <TableHead className="font-semibold py-3" style={{ color: 'var(--rush-text-2)' }}>Name</TableHead>
                <TableHead className="font-semibold py-3" style={{ color: 'var(--rush-text-2)' }}>Role</TableHead>
                <TableHead className="font-semibold py-3" style={{ color: 'var(--rush-text-2)' }}>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, index) => (
                <TableRow 
                  key={row.id} 
                  className="border-b transition-colors hover:bg-[var(--rush-hover-bg)]"
                  style={{ 
                    borderColor: 'var(--rush-border)',
                    background: 'var(--rush-bg3)'
                  }}
                >
                  <TableCell className="font-mono text-sm py-3" style={{ color: 'var(--rush-text-3)' }}>
                    {row.id}
                  </TableCell>
                  <TableCell className="font-medium py-3" style={{ color: 'var(--rush-text-1)' }}>{row.name}</TableCell>
                  <TableCell className="py-3" style={{ color: 'var(--rush-text-2)' }}>{row.role}</TableCell>
                  <TableCell className="py-3">
                    <Badge 
                      className={
                        row.status === 'Active' 
                          ? 'bg-[var(--rush-teal)] text-white'
                          : row.status === 'Pending'
                          ? 'bg-[var(--rush-amber)] text-white'
                          : 'bg-[var(--rush-bg2)] text-[var(--rush-text-3)] border border-[var(--rush-border)]'
                      }
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
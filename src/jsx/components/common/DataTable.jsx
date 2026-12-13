import { useState, useMemo } from 'react';

/**
 * Reusable table with loading, empty state and pagination.
 * Use it for every list page (users, courses, enrollments...).
 *
 * Usage:
 *   const columns = [
 *     { key: 'name',   title: 'Name' },
 *     { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
 *   ];
 *   <DataTable columns={columns} rows={users} loading={loading} pageSize={5} />
 */
const DataTable = ({ columns, rows, loading = false, pageSize = 10, emptyText = 'No records found.' }) => {
    const [page, setPage] = useState(1);
    const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
    const currentPage = Math.min(page, totalPages);

    const pageRows = useMemo(
        () => rows.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        [rows, currentPage, pageSize]
    );

    return (
        <div>
            <div className="table-responsive">
                <table className="table mb-0">
                    <thead>
                        <tr>
                            {columns.map((col) => (
                                <th key={col.key} className={col.className}>{col.title}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading && (
                            <tr>
                                <td colSpan={columns.length} className="text-center py-4">Loading…</td>
                            </tr>
                        )}
                        {!loading && rows.length === 0 && (
                            <tr>
                                <td colSpan={columns.length} className="text-center py-4">{emptyText}</td>
                            </tr>
                        )}
                        {!loading && pageRows.map((row) => (
                            <tr key={row.id}>
                                {columns.map((col) => (
                                    <td key={col.key} className={col.className}>
                                        {col.render ? col.render(row) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {!loading && rows.length > pageSize && (
                <div className="d-flex justify-content-between align-items-center pt-3">
                    <small>
                        Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, rows.length)} of {rows.length}
                    </small>
                    <div className="d-flex gap-2">
                        <button
                            type="button"
                            className="btn btn-outline-primary btn-sm"
                            disabled={currentPage === 1}
                            onClick={() => setPage(currentPage - 1)}
                        >
                            Previous
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline-primary btn-sm"
                            disabled={currentPage === totalPages}
                            onClick={() => setPage(currentPage + 1)}
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DataTable;

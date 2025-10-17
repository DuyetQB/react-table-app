import { useAllData } from "./hooks/useInfiniteData";
import { DataTable } from "./components/DataTable";

export default function App() {
  const query = useAllData();

  return (
    <div className="app">
      <div className="card">
        {query.isLoading && <div className="status">Loading…</div>}
        {query.isError && (
          <div className="status">
            Error loading: {query.error?.message ?? "unknown"}
          </div>
        )}
        {query.data && (
          <DataTable
            title="Table Name"
            caption="A table."
            columns={[
              { header: "Name", accessor: "name" },
              { header: "Language", accessor: "language" },
              { header: "Bio", accessor: "bio"},
              { header: "Version", accessor: "version", align: "center" },
            ]}
            data={query.data}
          />
        )}
      </div>
    </div>
  );
}

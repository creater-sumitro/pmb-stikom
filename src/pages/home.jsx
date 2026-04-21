import TableRow from "../component/inventaris";

function Home() {
  const datanya = [
    { id: 1, nama: "Laptop", kategori: "Elektronik", stok: 10, lokasi: "Gudang A" },
    { id: 2, nama: "Kursi Kantor", kategori: "Furniture", stok: 25, lokasi: "Gudang B" },
    { id: 3, nama: "Printer", kategori: "Elektronik", stok: 5, lokasi: "Gudang A" },
    { id: 4, nama: "Meja Kerja", kategori: "Furniture", stok: 12, lokasi: "Gudang C" },
  ];
  const thStyle = {
    border: "1px solid black",
    padding: "8px",
    backgroundColor: "#fffcfc",
  };
  const tdStyle = {
    border: "1px solid black",
    padding: "8px",
    backgroundColor: "#fffcfc",
  };

  return (
    <>
      <div className="home-container">
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={thStyle}>No</th>
              <th style={thStyle}>Nama Barang</th>
              <th style={thStyle}>Kategori</th>
              <th style={thStyle}>Stok</th>
              <th style={thStyle}>Lokasi</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            <TableRow index={0} item={datanya[0]} tdStyle={tdStyle} />
            <TableRow index={1} item={datanya[1]} tdStyle={tdStyle} />
            <TableRow index={2} item={datanya[2]} tdStyle={tdStyle} />
            <TableRow index={3} item={datanya[3]} tdStyle={tdStyle} />
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Home;
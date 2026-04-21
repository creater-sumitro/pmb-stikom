const TableRow = ({ item, index, tdStyle }) => {
  return (
    <tr>
      <td style={tdStyle}>{index + 1}</td>
      <td style={tdStyle}>{item.nama}</td>
      <td style={tdStyle}>{item.kategori}</td>
      <td style={tdStyle}>{item.stok}</td>
      <td style={tdStyle}>{item.lokasi}</td>
      <td style={tdStyle}>
        {item.stok > 10 ? "Tersedia" : "Stok Rendah"}
      </td>
    </tr>
  );
};

export default TableRow;